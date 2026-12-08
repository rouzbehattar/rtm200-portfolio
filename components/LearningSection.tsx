"use client";

import { motion } from "framer-motion";
import { ExternalLink, Clock, BookOpen, Tag, GraduationCap, Asterisk } from "lucide-react";
import { learning, Learning } from "@/data/portfolio";
import { TR, US } from "country-flag-icons/react/1x1";

function LearningCard({ learning, index }: { learning: Learning; index: number }) {
  return (
    <motion.a
      href={learning.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07 }}
      whileHover={{ y: -4 }}
      className="group flex flex-col rounded-2xl border overflow-hidden cursor-pointer transition-shadow hover:shadow-lg no-underline"
      style={{
        background: "var(--bg-secondary)",
        borderColor: "var(--border)",
        textDecoration: "none",
      }}
    >

      <div
        className="h-1 w-full flex-shrink-0"
        style={{ background: learning.color }}
      />

      <div className="flex flex-col gap-3 p-4 flex-1">
  
        <div className="flex flex-wrap gap-1.5">
          {learning.language === "tr" ? (
            <TR className="rounded-full w-4 h-4" />
          ) : learning.language === "eng" ? (
            <US className="rounded-full w-4 h-4" />
          ) : null}
          {learning.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full"
              style={{
                background: `${learning.color}18`,
                color: learning.color,
              }}
            >
              <Tag size={9} />
              {tag}
            </span>
          ))}
        </div>

        <h3
          className="text-sm font-semibold leading-snug line-clamp-2 group-hover:underline flex gap-2 items-start"
          style={{ color: "var(--text-primary)" }}
        >
          {learning.title}
        </h3>

        <p
          className="text-xs leading-relaxed line-clamp-3 flex-1"
          style={{ color: "var(--text-secondary)" }}
        >
          {learning.description}
        </p>

        <div
          className="flex items-center justify-between pt-2 mt-auto border-t"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="flex items-center gap-3">
            <span
              className="text-[10px]"
              style={{ color: "var(--text-muted)" }}
            >
              {learning.date}
            </span>
            <span
              className="flex items-center gap-1 text-[10px]"
              style={{ color: "var(--text-muted)" }}
            >
              <Clock size={10} />
              {learning.readTime}
            </span>
          </div>
          <span
            className="flex items-center gap-1 text-[10px] font-medium transition-colors group-hover:opacity-100 opacity-60"
            style={{ color: learning.color }}
          >
            Read from the source
            <ExternalLink size={10} />
          </span>
        </div>
      </div>
    </motion.a>
  );
}

export function LearningSection() {
  if (learning.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center py-16 gap-3 rounded-2xl border"
        style={{
          background: "var(--bg-secondary)",
          borderColor: "var(--border)",
        }}
      >
        <GraduationCap size={32} style={{ color: "var(--text-muted)" }} />
        <p className="text-sm" style={{ color: "var(--text-muted)" }}>
          No Learning yet. Check back soon!
        </p>
      </div>
    );
  }

  const groupedLearning = Object.groupBy(
    learning,
    (item) => item.category
  );

  return (
    <div className="flex flex-col gap-6">
      {Object.entries(groupedLearning).map(([category, items]) => (
        <section key={category}>
          <SectionLabel>
            <Asterisk size={15} />
            {category} ({items?.length})
            
          </SectionLabel>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
            {items?.map((item, i) => (
              <LearningCard
                key={item.id}
                learning={item}
                index={i}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className="text-sm font-medium flex gap-2 items-center"
      style={{ color: "var(--text-secondary)" }}
    >
      {children}
    </h2>
  );
}

