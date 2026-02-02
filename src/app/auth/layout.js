import Link from "next/link";

export default function AuthLayout({ children }) {
    return (
        <div className="min-h-screen grid lg:grid-cols-2">
            {/* Left Interface */}
            <div className="flex flex-col justify-center p-8 md:p-12 lg:p-16 relative bg-background">
                <Link
                    href="/"
                    className="absolute top-8 left-8 md:left-12 flex items-center gap-2 font-bold text-lg"
                >
                    <span className="text-secondary">DEC</span>
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                </Link>

                {children}
            </div>

            {/* Right Graphic - Hidden on Mobile */}
            <div className="hidden lg:flex flex-col items-center justify-center bg-secondary text-primary-foreground p-12 relative overflow-hidden">
                <div className="absolute inset-0 bg-secondary/90 z-10" />
                <div
                    className="absolute inset-0 bg-[url('/assets/images/auth-bg.jpg')] bg-cover bg-center opacity-50"
                />
                <div className="relative z-20 max-w-lg text-center space-y-6">
                    <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center mx-auto mb-8 shadow-glow">
                        <span className="text-3xl font-bold text-primary-foreground">D</span>
                    </div>
                    <h2 className="text-4xl font-bold tracking-tight text-white">
                        Join the Club of Visionaries
                    </h2>
                    <p className="text-neutral-400 text-lg">
                        Connect with 500+ student entrepreneurs, access exclusive resources, and launch your startup journey today.
                    </p>
                </div>

                {/* Decorative Blobs */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 z-0" />
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary/20 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2 z-0" />
            </div>
        </div>
    );
}
