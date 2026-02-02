"use client";

import { PageLayout } from "@/components/layout/PageLayout";

export default function ConvenerPage() {
    return (
        <PageLayout>
            <div className="container mx-auto px-4 py-12 max-w-4xl">
                <h1 className="text-4xl font-bold text-secondary mb-8">Convener Message</h1>
                <div className="flex flex-col md:flex-row-reverse gap-8 items-start">
                    <div className="w-full md:w-1/3 aspect-square bg-neutral-200 rounded-xl flex-shrink-0"></div>
                    <div className="prose prose-neutral dark:prose-invert">
                        <p>
                            Strategic guidance and mentorship are the cornerstones of success for any club...
                        </p>
                        <div className="pt-4">
                            <h3 className="font-bold text-xl">Convener Name</h3>
                            <p className="text-primary">Convener, DEC</p>
                        </div>
                    </div>
                </div>
            </div>
        </PageLayout>
    );
}
