"use client";

import { motion } from "framer-motion";
import { GraduationCap, Users, BookOpen, Code } from "lucide-react";

const useCases = [
  {
    icon: GraduationCap,
    title: "Students & researchers",
    description:
      "Accelerate learning from educational videos, lectures, and academic content",
    stats: "3x faster comprehension",
    gradient: "from-[#2142E7] to-[#03B5ED]",
  },
  {
    icon: Users,
    title: "Professionals",
    description:
      "Stay current with industry trends, conferences, and thought leadership",
    stats: "5+ hours saved weekly",
    gradient: "from-[#2142E7] to-[#03B5ED]",
  },
  {
    icon: BookOpen,
    title: "Lifelong learners",
    description:
      "Explore philosophy, science, culture, and expand knowledge effortlessly",
    stats: "50+ concepts/month",
    gradient: "from-[#2142E7] to-[#03B5ED]",
  },
  {
    icon: Code,
    title: "Developers",
    description:
      "Quickly grasp technical concepts, frameworks, and programming paradigms",
    stats: "10x faster onboarding",
    gradient: "from-[#2142E7] to-[#03B5ED]",
  },
  {
    icon: BookOpen,
    title: "Lifelong learners",
    description:
      "Explore philosophy, science, culture, and expand knowledge effortlessly",
    stats: "50+ concepts/month",
    gradient: "from-violet-500 to-pink-500",
  },
  {
    icon: Code,
    title: "Developers",
    description:
      "Quickly grasp technical concepts, frameworks, and programming paradigms",
    stats: "10x faster onboarding",
    gradient: "from-emerald-500 to-teal-500",
  },
];

export function UseCases() {
  return (
    <section
      id="use-cases"
      className="bg-gradient-to-b from-gray-50 to-white px-6 py-24 dark:from-gray-950 dark:to-black"
    >
      <div className="mx-auto max-w-7xl">
        {/* SOURCE Features Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-20 text-center"
        >
          <h2 className="mb-6 text-4xl font-bold text-gray-900 sm:text-5xl md:text-6xl dark:text-white">
            The fastest way to tell your story
          </h2>
          <p className="mx-auto mb-16 max-w-3xl text-lg text-gray-600 sm:text-xl dark:text-gray-400">
            SOURCE allows you to build interactive demos, videos, and visuals in
            minutes – without relying on technical or creative teams.
          </p>

          <div className="mb-20 grid gap-8 md:grid-cols-3">
            {/* No code required */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-center"
            >
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2142E7] to-[#03B5ED] shadow-lg">
                <svg
                  className="h-8 w-8 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-bold text-gray-900 dark:text-white">
                No code required
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Capture from anywhere. Record on any device using SOURCE&apos;s Chrome
                extension, Desktop App, or uploaded media.
              </p>
            </motion.div>

            {/* It takes minutes */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center"
            >
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2142E7] to-[#03B5ED] shadow-lg">
                <svg
                  className="h-8 w-8 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-bold text-gray-900 dark:text-white">
                It takes minutes
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Build interactive demos. Create engaging demos with voiceovers,
                branching, and other interactions.
              </p>
            </motion.div>

            {/* Beautiful and on-brand */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-center"
            >
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2142E7] to-[#03B5ED] shadow-lg">
                <svg
                  className="h-8 w-8 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z"
                  />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-bold text-gray-900 dark:text-white">
                Beautiful and on-brand
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Generate videos and visuals. Don&apos;t wait on designers or
                agencies. Stand out with beautiful, on-brand videos and visuals.
              </p>
            </motion.div>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {/* Always up-to-date */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-center"
            >
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2142E7] to-[#03B5ED] shadow-lg">
                <svg
                  className="h-8 w-8 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-bold text-gray-900 dark:text-white">
                Always up-to-date
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Update with an AI Agent. Keep demos up-to-date as your product
                changes. It&apos;s all automated for you.
              </p>
            </motion.div>

            {/* Distribution made easy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="text-center"
            >
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2142E7] to-[#03B5ED] shadow-lg">
                <svg
                  className="h-8 w-8 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"
                  />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-bold text-gray-900 dark:text-white">
                Distribution made easy
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Share & Embed. Embed on your website, share custom links with
                prospects, download as a GIF, or share as a video.
              </p>
            </motion.div>

            {/* Drive action */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="text-center"
            >
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2142E7] to-[#03B5ED] shadow-lg">
                <svg
                  className="h-8 w-8 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                  />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-bold text-gray-900 dark:text-white">
                Drive action
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Analyze instantly. Leverage analytics to identify your viewers,
                understand how they engage, and drive action.
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-20 text-center"
        >
          <div className="mb-8 inline-block rounded-xl border border-[#2142E7]/20 bg-white px-5 py-2 text-xs font-semibold shadow-arcade-sm dark:bg-white/5">
            <span className="animated-gradient-text tracking-tight">
              Use cases
            </span>
          </div>
          <h2 className="mb-6 text-4xl font-bold text-gray-900 sm:text-5xl md:text-6xl dark:text-white">
            Built for curious minds
          </h2>
          <p className="mx-auto max-w-3xl text-lg text-gray-600 sm:text-xl dark:text-gray-400">
            Whether you&apos;re studying, working, or exploring — SOURCE amplifies
            your learning
          </p>
        </motion.div>

        {/* Use cases grid */}
        <div className="grid gap-8 md:grid-cols-2">
          {useCases.map((useCase, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              {/* Card */}
              <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-8 transition-all duration-300 hover:border-transparent dark:border-gray-800 dark:bg-gray-900">
                {/* Gradient border on hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${useCase.gradient} rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-10`}
                ></div>

                {/* Gradient accent */}
                <div
                  className={`absolute right-0 top-0 h-32 w-32 bg-gradient-to-br ${useCase.gradient} rounded-full opacity-10 blur-2xl`}
                ></div>

                {/* Content */}
                <div className="relative">
                  {/* Icon */}
                  <div className="mb-5">
                    <div
                      className={`h-14 w-14 bg-gradient-to-br ${useCase.gradient} flex items-center justify-center rounded-xl shadow-lg`}
                    >
                      <useCase.icon className="h-7 w-7 text-white" />
                    </div>
                  </div>

                  <h3 className="mb-3 text-2xl font-bold text-gray-900 dark:text-white">
                    {useCase.title}
                  </h3>
                  <p className="mb-4 leading-relaxed text-gray-600 dark:text-gray-400">
                    {useCase.description}
                  </p>

                  {/* Stats badge */}
                  <div className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-4 py-2 dark:border-gray-700 dark:bg-gray-800">
                    <div className="h-2 w-2 rounded-full bg-green-500"></div>
                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                      {useCase.stats}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
