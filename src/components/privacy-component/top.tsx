"use client"

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import React from "react";



type TopProps = {
    title: string;
    summary: string;
    updated: string;
    icon: LucideIcon;
}

export const Top = ({ title, summary, updated, icon }: TopProps) => {
    return (
        <section className="bg-accent/50 px-4 py-12">
            <div className="mx-auto max-w-3xl text-center grid place-items-center">
                <motion.div
                    initial={{opacity: 0, y:-20}}
                    animate={{opacity: 1, y:0}}
                    transition={{duration: 0.4}}
                    className="w-12 h-12 rounded-full bg-accent flex items-center justify-center"
                >
                    {React.createElement(icon, { className: "mx-auto h-8 w-8 text-primary" })}
                </motion.div>
                <motion.h1 
                    initial={{opacity: 0, y:-20}}
                    animate={{opacity: 1, y:0}}
                    transition={{duration: 0.4}}
                    className="mt-6 text-3xl sm:text-6xl font-bricolage font-extrabold tracking-tight"
                >
                    {title}
                </motion.h1>
                <motion.p 
                    initial={{opacity: 0, y:20}}
                    animate={{opacity: 1, y:0}}
                    transition={{duration: 0.4, delay: 0.2}}
                    className="mt-4 text-sm text-muted-foreground sm:text-base"
                >
                    Last updated: {updated}
                </motion.p>
                <motion.p 
                    initial={{opacity: 0, y:20}}
                    animate={{opacity: 1, y:0}}
                    transition={{duration: 0.4, delay: 0.2}}
                    className="mt-4 text-muted-foreground sm:text-lg"
                >
                    {summary}
                </motion.p>
            </div>
        </section>
    )
}