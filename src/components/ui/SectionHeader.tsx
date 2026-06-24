"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  tag?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
  className?: string;
}

export default function SectionHeader({
  tag,
  title,
  subtitle,
  center = false,
  light = false,
  className,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={cn(center ? "text-center" : "", className)}
    >
      {tag && (
        <span className="inline-flex items-center gap-2 text-brand-red font-semibold text-sm uppercase tracking-widest mb-4">
          <span className="w-8 h-px bg-brand-red" />
          {tag}
          <span className="w-8 h-px bg-brand-red" />
        </span>
      )}
      <h2
        className={cn(
          "text-3xl md:text-4xl lg:text-5xl font-display font-bold leading-tight mb-5",
          light ? "text-white" : "text-brand-dark"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "text-lg leading-relaxed",
            center ? "mx-auto" : "",
            light ? "text-gray-300" : "text-gray-500",
            "max-w-2xl"
          )}
        >
          {subtitle}
        </p>
      )}
      <div className={cn("mt-6 w-16 h-1 bg-brand-red rounded-full", center ? "mx-auto" : "")} />
    </motion.div>
  );
}
