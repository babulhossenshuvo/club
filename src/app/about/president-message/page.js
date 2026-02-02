"use client";

import { PageLayout } from "@/components/layout/PageLayout";

export default function PresidentMessagePage() {
    return (
        <PageLayout>
            <div className="container mx-auto px-4 py-12 max-w-4xl">
                <h1 className="text-4xl font-bold text-secondary mb-8">Message from the President</h1>
                <div className="flex flex-col md:flex-row gap-8 items-start">
                    <div className="w-full md:w-1/3 aspect-[3/4] bg-neutral-200 rounded-xl flex-shrink-0"></div>
                    <div className="prose prose-neutral dark:prose-invert">
                        <p className="text-lg leading-relaxed text-muted-foreground font-medium">
                            "Welcome to the Daffodil Entrepreneurs Club. Our mission is to ignite the spark of innovation..."
                        </p>
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                        </p>
                        <p>
                            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.
                        </p>
                        <div className="pt-4">
                            <h3 className="font-bold text-xl">Name Here</h3>
                            <p className="text-primary">President, DEC</p>
                        </div>
                    </div>
                </div>
            </div>
        </PageLayout>
    );
}
