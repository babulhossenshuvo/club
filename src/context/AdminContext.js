"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

const AdminContext = createContext({});

// Mock Admin Check - In real app, check custom claims or Firestore role
const checkIsAdmin = async (user) => {
    if (!user) return false;
    try {
        // Force refresh token to get latest claims
        const idTokenResult = await user.getIdTokenResult(true);
        // Check for 'admin' custom claim
        return !!idTokenResult.claims.admin;
    } catch (error) {
        console.error("Error verifying admin claim:", error);
        return false;
    }
};

export const AdminProvider = ({ children }) => {
    const { user, loading: authLoading } = useAuth();
    const [isAdmin, setIsAdmin] = useState(false);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const verifyAdmin = async () => {
            if (authLoading) return;

            if (!user) {
                setLoading(false);
                setIsAdmin(false);
                router.push("/auth/login"); // Redirect if not logged in
                return;
            }

            const adminStatus = await checkIsAdmin(user);
            setIsAdmin(adminStatus);
            setLoading(false);

            if (!adminStatus) {
                router.push("/dashboard"); // Redirect regular members
            }
        };

        verifyAdmin();
    }, [user, authLoading, router]);

    if (loading || authLoading) {
        return (
            <div className="h-screen w-full flex items-center justify-center bg-background">
                <div className="flex flex-col items-center gap-4">
                    <Loader2 className="w-8 h-8 animate-spin text-primary" />
                    <p className="text-muted-foreground text-sm">Verifying Access...</p>
                </div>
            </div>
        );
    }

    if (!isAdmin) return null;

    return (
        <AdminContext.Provider value={{ isAdmin }}>
            {children}
        </AdminContext.Provider>
    );
};

export const useAdmin = () => useContext(AdminContext);
