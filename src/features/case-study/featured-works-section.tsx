"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, type Variants } from "framer-motion";
import {
  CASE_STUDIES,
  getCaseStudy,
  type CaseStudyItem,
} from "./case-studies-data";

// Reusable animation variants
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const tagItemAnim: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.3, ease: "easeOut" },
  },
};

export function FeaturedWorksSection() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const requestedId = searchParams.get("id");

  const [selectedCase, setSelectedCase] = useState<CaseStudyItem | null>(
    // Resolved on first render so the server HTML contains the case study text.
    () => getCaseStudy(requestedId) ?? null,
  );
  const sectionRef = useRef<HTMLElement>(null);
  const projectDetailsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (requestedId) {
      const match = getCaseStudy(requestedId);
      if (match) {
        setSelectedCase(match);
        setTimeout(() => {
          projectDetailsRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
        }, 100);
      }
    }
  }, [requestedId]);

  const handleSelectCase = (item: CaseStudyItem) => {
    setSelectedCase(item);
    router.replace(`/case-study?id=${item.id}`, { scroll: false });
    setTimeout(() => {
      projectDetailsRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 60);
  };

  const handleBackToList = () => {
    setSelectedCase(null);
    router.replace("/case-study", { scroll: false });
    setTimeout(() => {
      sectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 40);
  };

  // VIEW 2: CASE STUDY DETAIL VIEW
  if (selectedCase) {
    return (
      <section
        ref={sectionRef}
        className="mx-auto max-w-[1180px] bg-white px-4 py-12 text-slate-900 sm:px-6 lg:px-8"
      >
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-10 flex justify-start"
        >
          <button
            type="button"
            onClick={handleBackToList}
            className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-200 bg-[#F8F9FA] px-4 py-2 text-sm font-semibold text-slate-700 shadow-xs transition-all hover:bg-slate-200 hover:text-slate-900"
          >
            <ArrowLeft className="size-4 text-[#0053FA] transition-transform group-hover:-translate-x-1" />
            <span>Back to Case Studies</span>
          </button>
        </motion.div>

        {/* Project Details Grid */}
        <div
          ref={projectDetailsRef}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55 }}
            className="relative h-[300px] w-full transform-gpu overflow-hidden rounded-[24px] sm:h-[380px] md:h-[420px] lg:col-span-6"
          >
            <Image
              src={selectedCase.imageSrc}
              alt={selectedCase.imageAlt}
              fill
              className="object-cover object-center"
              priority
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="flex flex-col justify-start space-y-4 text-left lg:col-span-6"
          >
            <h2 className="text-3xl font-bold tracking-tight text-[#0B0F19] md:text-4xl">
              Project Details
            </h2>
            {selectedCase.projectDetailsText.map((p, idx) => (
              <p
                key={idx}
                className="text-basic leading-relaxed text-[#64748B]"
              >
                {p}
              </p>
            ))}
          </motion.div>
        </div>

        {/* Tech Stack & Industry */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-10 grid grid-cols-1 items-start gap-8 border-t border-slate-100 pt-8 lg:grid-cols-12"
        >
          <div className="text-left lg:col-span-7">
            <span className="mb-3 block text-sm font-semibold tracking-wide text-[#64748B] uppercase">
              Technology
            </span>
            <div className="flex flex-wrap gap-2.5">
              {selectedCase.technologies.map((tech, i) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className="inline-block rounded-full border border-[#0053FA]/30 bg-blue-50/50 px-4 py-1.5 text-xs font-semibold text-[#003BDE] shadow-xs"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </div>

          <div className="text-left lg:col-span-5">
            <span className="mb-3 block text-sm font-semibold tracking-wide text-[#64748B] uppercase">
              INDUSTRY
            </span>
            <span className="inline-block rounded-full bg-[linear-gradient(180deg,#002688_0%,#0053FA_60%,#3BE4FF_100%)] bg-[length:200%_200%] px-5 py-2 text-sm font-semibold text-white shadow-sm">
              {selectedCase.industry}
            </span>
          </div>
        </motion.div>

        {/* Project Research */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55 }}
          className="mt-14 space-y-4 text-left"
        >
          <h2 className="text-3xl font-bold tracking-tight text-[#0B0F19] md:text-4xl">
            Project Research
          </h2>
          {selectedCase.projectResearchText.map((p, idx) => (
            <p key={idx} className="text-basic leading-relaxed text-[#64748B]">
              {p}
            </p>
          ))}
        </motion.div>

        {/* Project Results */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55 }}
          className="mt-14 space-y-4 text-left"
        >
          <h2 className="text-3xl font-bold tracking-tight text-[#0B0F19] md:text-4xl">
            Project Results
          </h2>
          {selectedCase.projectResultsText.map((p, idx) => (
            <p key={idx} className="text-basic leading-relaxed text-[#64748B]">
              {p}
            </p>
          ))}
        </motion.div>

        {/* Metrics Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16 border-t border-b border-slate-200 py-8"
        >
          <div className="grid grid-cols-3 divide-x divide-slate-200">
            {selectedCase.metrics.map((metric, i) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="px-4 text-center"
              >
                <div className="text-2xl font-bold text-[#0B0F19] sm:text-3xl md:text-4xl">
                  {metric.value}
                </div>
                <div className="mt-2 text-xs font-semibold tracking-widest text-[#94A3B8] uppercase sm:text-sm">
                  {metric.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>
    );
  }

  // VIEW 1: CARDS LIST VIEW
  return (
    <section
      ref={sectionRef}
      className="mx-auto max-w-[1280px] scroll-mt-24 px-4 py-16 sm:px-6 md:py-24 lg:px-8"
    >
      {/* Header Pill with subtle entrance */}
      <motion.div
        initial={{ opacity: 0, y: -14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        className="mb-12 flex flex-col items-center text-center md:mb-16"
      >
        <span className="text-basic inline-block rounded-md border-b-4 border-slate-200 bg-[#F5F5F5] px-3.5 py-1 font-semibold tracking-wide text-[#2b2bad] shadow-xl/20">
          Featured Works
        </span>
      </motion.div>

      {/* Case Studies Staggered List */}
      <div className="space-y-12 md:space-y-16">
        {CASE_STUDIES.map((item, index) => {
          const isEven = index % 2 !== 0;

          return (
            <motion.div
              key={item.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeInUp}
              className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8"
            >
              {/* Image Preview with slide & zoom on scroll */}
              <motion.div
                initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className={`group relative h-[280px] w-full transform-gpu overflow-hidden rounded-[28px] bg-slate-100 sm:h-[360px] md:h-[420px] lg:col-span-5 ${
                  isEven ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <Image
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  fill
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  priority={index === 0}
                />
              </motion.div>

              {/* Content Card with subtle elevation */}
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: 0.15 }}
                className={`flex transform-gpu flex-col justify-between rounded-[32px] bg-[#F3F4F6] p-6 shadow-xs transition-shadow duration-300 hover:shadow-md sm:p-8 md:p-10 lg:col-span-7 lg:min-h-[420px] ${
                  isEven ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <div className="space-y-5">
                  <div className="flex items-baseline gap-3">
                    <span className="text-2xl font-bold text-slate-900 md:text-3xl">
                      {item.number}
                    </span>
                    <h3 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
                      {item.title}
                    </h3>
                  </div>

                  {/* Staggered tags */}
                  <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ staggerChildren: 0.05 }}
                    className="flex flex-wrap gap-2"
                  >
                    {item.tags.map((tag) => (
                      <motion.span
                        key={tag}
                        variants={tagItemAnim}
                        className="rounded-full border border-slate-200/60 bg-white px-3 py-1 text-xs font-bold tracking-wider text-slate-700 uppercase shadow-2xs sm:text-sm"
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </motion.div>

                  <div className="space-y-2 border-l-4 border-white pt-2 pl-4">
                    <h4 className="text-base font-bold text-black md:text-xl">
                      {item.subtitle}
                    </h4>
                    <p className="text-basic leading-relaxed text-black">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="pt-6">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={() => handleSelectCase(item)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border-b bg-[#d6d6d666] px-4 py-2 font-bold text-black shadow-[0_4px_0_#d8dbe0,0_10px_20px_rgba(0,0,0,0.12),0_4px_6px_rgba(0,0,0,0.06)] transition-colors hover:bg-white active:translate-y-[2px] active:shadow-[0_2px_0_#d8dbe0,0_4px_8px_rgba(0,0,0,0.1)] sm:gap-2.5 sm:px-6 sm:py-2.5 sm:text-base"
                  >
                    <span>Read More</span>
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

export default FeaturedWorksSection;
