"use client";

import { PageLayout } from "@/components/layout/PageLayout";
import { motion } from "framer-motion";

export default function MissionPage() {
    return (
        <PageLayout>
            <div className="container mx-auto px-4 py-12 space-y-12">
                <section className="text-center space-y-4">
                    <h1 className="text-4xl font-bold text-secondary">Mission & Vision</h1>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        The driving force behind the Daffodil Entrepreneurs Club.
                    </p>
                </section>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-primary/5 p-8 rounded-2xl border border-primary/10"
                    >
                        <h2 className="text-2xl font-bold mb-4 text-primary">Our Mission</h2>
                        <p className="text-neutral-700 leading-relaxed">
                            To cultivate an entrepreneurial mindset among students by providing resources, mentorship, and a collaborative ecosystem. We aim to bridge the gap between academic learning and real-world business challenges, empowering students to launch sustainable ventures.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-secondary/5 p-8 rounded-2xl border border-secondary/10"
                    >
                        <h2 className="text-2xl font-bold mb-4 text-secondary">Our Vision</h2>
                        <p className="text-neutral-700 leading-relaxed">
                            To be the leading student-driven entrepreneurship platform in Bangladesh, producing globally competitive leaders and innovators who contribute to the nation's economic growth and social development.
                        </p>
                    </motion.div>
                </div>
            </div>
        </PageLayout>
    );
}
