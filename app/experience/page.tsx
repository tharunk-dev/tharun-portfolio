"use client";

import { motion } from "framer-motion";

export default function ExperiencePage() {
  const experiences = [
    {
      company: "Zscaler",
      role: "Senior Software Developer",
      duration: "Sep 2022 – Present",
    },
    {
      company: "Verisk",
      role: "Software Developer",
      duration: "Dec 2020 – Aug 2022",
    },
    {
      company: "Avhana Health",
      role: "Software Developer",
      duration: "Dec 2018 – Nov 2020",
    },
    {
      company: "Iprism Technologies",
      role: "Associate Software Developer",
      duration: "May 2016 – Nov 2018",
    },
  ];

  return (
    <main className="container mx-auto px-4 py-14">
      {/* Title */}
      <motion.h1
        className="text-4xl font-bold text-center mb-14"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Experience
      </motion.h1>

      {/* Timeline */}
      <div className="relative max-w-3xl mx-auto">
        {/* Vertical line */}
        <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />

        <div className="space-y-10">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className="relative pl-14"
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: index * 0.15 }}
            >
              {/* Dot */}
              <span className="absolute left-2 top-2 w-4 h-4 rounded-full bg-brand border-4 border-background" />

              {/* Card */}
              <div className="bg-card border border-border rounded-xl p-6">
                <h2 className="text-lg font-semibold text-text">
                  {exp.company}
                </h2>
                <p className="text-text-muted mt-1">
                  {exp.role}
                  <span className="mx-2">•</span>
                  <span className="italic">{exp.duration}</span>
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
