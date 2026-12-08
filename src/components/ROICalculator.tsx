"use client";

import { motion } from "framer-motion";
import React from "react";

export default function ROICalculator() {
  const [callsMissed, setCallsMissed] = React.useState(8);
  const [jobValue, setJobValue] = React.useState(350);

  const recoveredJobs = callsMissed * 0.5;
  const monthlyRecovered = recoveredJobs * jobValue * 4;
  const monthlySpend = 895;
  const net = monthlyRecovered - monthlySpend;

  return (
    <section id="roi" className="py-20 lg:py-32" aria-labelledby="roi-heading">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-baseline gap-4 lg:gap-8 mb-16">
          <h2
            id="roi-heading"
            className="font-serif font-semibold tracking-tight text-4xl lg:text-5xl leading-tight text-[var(--color-text)]"
          >
            What one missed call costs
          </h2>
          <span className="text-xs font-mono uppercase tracking-widest text-[var(--color-text-muted)] opacity-60">
            Section 4 of 5
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <div className="rounded-[20px] border border-black/10 bg-white p-8 shadow-card-contact">
              <p className="text-xs font-mono uppercase tracking-widest text-[var(--color-text-muted)] mb-6">
                Missed calls per week
              </p>
              <input
                type="range"
                min={0}
                max={30}
                step={1}
                value={callsMissed}
                onChange={(e) => setCallsMissed(Number(e.target.value))}
                className="w-full h-2 bg-black/10 rounded-lg appearance-none cursor-pointer accent-[var(--color-accent)]"
              />
              <p className="mt-3 text-3xl font-serif font-bold text-[var(--color-text)]">
                {callsMissed}
              </p>
            </div>
            <div className="rounded-[20px] border border-black/10 bg-white p-8 shadow-card-contact">
              <p className="text-xs font-mono uppercase tracking-widest text-[var(--color-text-muted)] mb-6">
                Average job value (£)
              </p>
              <input
                type="range"
                min={150}
                max={1200}
                step={50}
                value={jobValue}
                onChange={(e) => setJobValue(Number(e.target.value))}
                className="w-full h-2 bg-black/10 rounded-lg appearance-none cursor-pointer accent-[var(--color-accent)]"
              />
              <p className="mt-3 text-3xl font-serif font-bold text-[var(--color-text)]">
                £{jobValue}
              </p>
            </div>
            <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
              Based on a 10-van firm missing ~8 calls a week at £350 average job
              value &mdash; recovering half pays for the service many times over.
            </p>
          </div>

          <div className="rounded-[24px] border border-black/10 bg-white p-8 lg:p-12 shadow-card-stacked">
            <h3 className="font-serif font-semibold text-xl leading-tight text-[var(--color-text)] mb-6">
              Monthly impact
            </h3>
            <div className="grid grid-cols-1 gap-6 mb-8">
              <div className="flex justify-between border-b border-black/5 pb-3">
                <span className="text-sm text-[var(--color-text-muted)]">Jobs recovered / month</span>
                <span className="font-serif font-bold text-lg text-[var(--color-text)]">{recoveredJobs.toFixed(0)}</span>
              </div>
              <div className="flex justify-between border-b border-black/5 pb-3">
                <span className="text-sm text-[var(--color-text-muted)]">Revenue recovered</span>
                <span className="font-serif font-bold text-lg text-[var(--color-text)]">
                  £{monthlyRecovered.toFixed(0)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-[var(--color-text-muted)]">Net after service cost</span>
                <span className={`font-serif font-bold text-lg ${net >= 0 ? "text-[var(--color-accent)]" : "text-[var(--color-text-muted)]"}`}>
                  £{net >= 0 ? "+" : ""}{net.toFixed(0)}
                </span>
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="rounded-[16px] border border-black/10 bg-black/5 p-6 text-center"
            >
              <p className="text-xs font-mono uppercase tracking-widest text-[var(--color-text-muted)] mb-2">
                10-van firm example
              </p>
              <p className="text-lg font-serif font-bold text-[var(--color-text)]">
                £{monthlyRecovered.toFixed(0)} recovered on £{monthlySpend} spend
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
