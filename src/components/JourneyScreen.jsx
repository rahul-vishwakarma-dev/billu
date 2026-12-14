"use client"

import { motion } from "motion/react"
import { Heart, ArrowRight } from "lucide-react"
import { journey } from "@/data/photoStories"

export default function JourneyScreen({ onNext }) {
    return (
        <motion.div
            className="min-h-screen flex flex-col items-center px-4 py-12 relative z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
        >
            <motion.div
                className="text-center max-w-2xl mx-auto mb-10"
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 1 }}
            >
                <p className="text-xs tracking-[0.3em] uppercase text-pink-300/60 mb-2">The Book of Us</p>
                <h1 className="text-3xl md:text-4xl text-pink-200 font-semibold leading-tight">
                    हमारी <span className="text-pink-400 font-bold">कहानी</span>
                </h1>
                <p className="text-pink-300/80 mt-3">22 · 10 · 2024 से</p>
            </motion.div>

            <div className="relative w-full max-w-xl mx-auto">
                {/* the line */}
                <motion.div
                    className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-pink-500/0 via-pink-500/50 to-pink-500/0"
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    style={{ originY: 0 }}
                    transition={{ delay: 0.6, duration: 2.5, ease: "easeOut" }}
                />

                {journey.map((item, i) => {
                    const left = i % 2 === 0
                    return (
                        <motion.div
                            key={i}
                            className={`relative flex md:w-1/2 mb-6 pl-12 md:pl-0 ${left ? "md:pr-10 md:ml-0" : "md:pl-10 md:ml-auto"}`}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8 + i * 0.35, duration: 0.7 }}
                        >
                            <span
                                className={`absolute top-4 left-[13px] md:left-auto w-4 h-4 rounded-full bg-pink-500 shadow-[0_0_14px_rgba(236,72,153,0.9)] ${left ? "md:-right-2" : "md:-left-2"}`}
                            />
                            <div className="w-full bg-pink-950/25 backdrop-blur-md border border-pink-500/25 rounded-2xl p-4 hover:border-pink-400/60 transition-colors">
                                <p className="text-xs text-pink-300/70 mb-1">{item.date}</p>
                                <h3 className="text-lg text-pink-200 font-bold mb-1">{item.title}</h3>
                                <p className="text-sm text-pink-100/80 leading-relaxed">{item.text}</p>
                            </div>
                        </motion.div>
                    )
                })}
            </div>

            <motion.button
                onClick={onNext}
                className="mt-8 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 hover:scale-105 shadow-lg flex items-center justify-center"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + journey.length * 0.35, duration: 0.7 }}
            >
                <Heart className="w-5 h-5 mr-2 fill-current" />
                तस्वीरें देखो
                <ArrowRight className="w-5 h-5 ml-2" />
            </motion.button>
        </motion.div>
    )
}
