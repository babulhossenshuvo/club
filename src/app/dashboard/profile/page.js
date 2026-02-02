"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Camera, Save, User } from "lucide-react";
import { Button } from "@/components/common/Button";
import { Input } from "@/components/forms/Input";
import { TagInput } from "@/components/forms/TagInput";
import Image from "next/image";

export default function ProfilePage() {
    const [isLoading, setIsLoading] = useState(false);
    const [skills, setSkills] = useState(["React", "Entrepreneurship"]);
    const [interests, setInterests] = useState(["AI", "Startups"]);

    const { register, handleSubmit, formState: { errors } } = useForm({
        defaultValues: {
            fullName: "John Doe",
            bio: "Aspiring entrepreneur and software engineer. enhancing skills in web development and business strategy.",
            phone: "+880 1712 345678",
            linkedin: "https://linkedin.com/in/johndoe",
            github: "https://github.com/johndoe",
            portfolio: "https://johndoe.dev"
        }
    });

    const onSubmit = async (data) => {
        setIsLoading(true);
        try {
            const profileData = {
                ...data,
                skills,
                interests
            };

            console.log("Saving Profile:", profileData);
            await new Promise(resolve => setTimeout(resolve, 1500));
            alert("Profile updated successfully!");
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold">My Profile</h1>
                    <p className="text-muted-foreground">Manage your personal information and public profile.</p>
                </div>
                <Button
                    onClick={handleSubmit(onSubmit)}
                    isLoading={isLoading}
                    className="bg-primary text-primary-foreground hover:bg-primary-dark"
                >
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Avatar & Basic Info */}
                <div className="space-y-6">
                    <div className="bg-white dark:bg-zinc-900 rounded-xl border border-border/50 p-6 flex flex-col items-center text-center space-y-4">
                        <div className="relative group cursor-pointer">
                            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-background bg-secondary/10 relative">
                                {/* Fallback or actual image */}
                                <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                                    <User className="w-12 h-12" />
                                </div>
                            </div>
                            <div className="absolute inset-0 rounded-full bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <Camera className="w-8 h-8 text-white" />
                            </div>
                        </div>

                        <div>
                            <h3 className="font-bold text-lg">John Doe</h3>
                            <p className="text-sm text-muted-foreground">Member since Jan 2024</p>
                        </div>

                        <div className="w-full pt-4 border-t border-border/50">
                            <div className="flex justify-between text-sm py-2">
                                <span className="text-muted-foreground">Student ID</span>
                                <span className="font-medium">221-15-1234</span>
                            </div>
                            <div className="flex justify-between text-sm py-2">
                                <span className="text-muted-foreground">Dept</span>
                                <span className="font-medium">CSE</span>
                            </div>
                            <div className="flex justify-between text-sm py-2">
                                <span className="text-muted-foreground">Batch</span>
                                <span className="font-medium">59th</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Edit Form */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white dark:bg-zinc-900 rounded-xl border border-border/50 p-6 space-y-6">
                        <h3 className="font-semibold text-lg">Personal Details</h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input
                                label="Full Name"
                                {...register("fullName")}
                            />
                            <Input
                                label="Phone Number"
                                {...register("phone")}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium leading-none">Bio</label>
                            <textarea
                                className="flex min-h-[100px] w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                placeholder="Tell us about yourself..."
                                {...register("bio")}
                            />
                        </div>

                        <div className="space-y-6 pt-4">
                            <TagInput
                                label="Skills"
                                placeholder="e.g. Leadership, Marketing, Coding..."
                                tags={skills}
                                onTagsChange={setSkills}
                            />

                            <TagInput
                                label="Interests"
                                placeholder="e.g. AI, FinTech, Social Impact..."
                                tags={interests}
                                onTagsChange={setInterests}
                            />
                        </div>
                    </div>

                    <div className="bg-white dark:bg-zinc-900 rounded-xl border border-border/50 p-6 space-y-6">
                        <h3 className="font-semibold text-lg">Social Links</h3>

                        <Input
                            label="LinkedIn URL"
                            placeholder="https://linkedin.com/in/..."
                            {...register("linkedin")}
                        />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input
                                label="GitHub URL"
                                placeholder="https://github.com/..."
                                {...register("github")}
                            />
                            <Input
                                label="Portfolio / Website"
                                placeholder="https://..."
                                {...register("portfolio")}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
