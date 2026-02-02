"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { ArrowLeft, Save } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/common/Button";
import { Input } from "@/components/forms/Input";
import { TagInput } from "@/components/forms/TagInput";

export default function NewBusinessPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [tags, setTags] = useState([]);

    const { register, handleSubmit, formState: { errors } } = useForm();

    const onSubmit = async (data) => {
        setIsLoading(true);
        try {
            console.log("New Business Data:", { ...data, tags });
            await new Promise(resolve => setTimeout(resolve, 1500));
            router.push("/dashboard/businesses");
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div className="flex items-center gap-4">
                <Link
                    href="/dashboard/businesses"
                    className="p-2 -ml-2 hover:bg-secondary/10 rounded-full transition-colors"
                >
                    <ArrowLeft className="w-5 h-5" />
                </Link>
                <div>
                    <h1 className="text-2xl font-bold">Register New Business</h1>
                    <p className="text-muted-foreground">Fill in the details to register your startup with DEC.</p>
                </div>
            </div>

            <div className="bg-white dark:bg-zinc-900 rounded-xl border border-border/50 p-6 md:p-8">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="space-y-4">
                        <h3 className="font-semibold text-lg border-b border-border/50 pb-2">Basic Info</h3>

                        <Input
                            label="Startup Name"
                            placeholder="e.g. InnovateX"
                            {...register("name", { required: "Name is required" })}
                            error={errors.name}
                        />

                        <Input
                            label="Tagline"
                            placeholder="Short catchy description"
                            {...register("tagline", { required: "Tagline is required" })}
                            error={errors.tagline}
                        />

                        <div className="space-y-2">
                            <label className="text-sm font-medium leading-none">Category</label>
                            <select
                                className="flex h-11 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                {...register("category", { required: "Category is required" })}
                            >
                                <option value="">Select Category</option>
                                <option value="Technology">Technology</option>
                                <option value="Agriculture">Agriculture</option>
                                <option value="E-commerce">E-commerce</option>
                                <option value="Education">Education</option>
                                <option value="Health">Health</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h3 className="font-semibold text-lg border-b border-border/50 pb-2 pt-4">Details</h3>

                        <div className="space-y-2">
                            <label className="text-sm font-medium leading-none">Description</label>
                            <textarea
                                className="flex min-h-[120px] w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                placeholder="Detailed description of your startup..."
                                {...register("description")}
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium leading-none">Stage</label>
                                <select
                                    className="flex h-11 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                    {...register("stage")}
                                >
                                    <option value="Idea">Idea Phase</option>
                                    <option value="MVP">MVP / Prototype</option>
                                    <option value="Early">Early Traction</option>
                                    <option value="Revenue">Revenue Generating</option>
                                </select>
                            </div>
                            <Input
                                label="Team Size"
                                type="number"
                                placeholder="1"
                                {...register("teamSize")}
                            />
                        </div>
                    </div>

                    <div className="border-t border-border/50 pt-6 flex justify-end gap-3">
                        <Link href="/dashboard/businesses">
                            <Button type="button" variant="ghost">Cancel</Button>
                        </Link>
                        <Button
                            type="submit"
                            className="bg-primary text-primary-foreground hover:bg-primary-dark"
                            isLoading={isLoading}
                        >
                            Submit for Approval
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
