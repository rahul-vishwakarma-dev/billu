"use client"

import { useState } from "react"
import { motion } from "motion/react"
import { Heart, ArrowRight, Mail } from "lucide-react"
import { heartNotes, nicknames } from "@/data/photoStories"

function NoteCard({ note, index }) {
    const [open, setOpen] = useState(false)
    return (
        <motion.div
            className="relative h-44 perspective-1000 cursor-pointer"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 + index * 0.15 }}
            onClick={() => setOpen(!open)}
        >
            <motion.div
                className="relative w-full h-full transform-style-preserve-3d"
                animate={{ rotateY: open ? 180 : 0 }}
                transition={{ duration: 0.7, ease: "easeInOut" }}
            >
                <div className="absolute inset-0 backface-hidden rounded-2xl bg-gradient-to-br from-pink-500/25 to-purple-600/25 border border-pink-400/30 flex flex-col items-center justify-center p-4 text-center">
                    <Mail className="w-7 h-7 text-pink-300 mb-3" />
                    <p className="text-[11px] tracking-[0.2em] uppercase text-pink-300/60 mb-1">open when</p>
                    <p className="text-pink-100 font-semibold leading-snug">{note.front}</p>
                </div>
                <div className="absolute inset-0 backface-hidden rotateY-180 transform rounded-2xl bg-pink-950/80 border border-pink-400/50 flex items-center justify-center p-4 text-center">
                    <p className="text-pink-200 leading-relaxed text-[15px]">{note.back}</p>
                </div>
            </motion.div>
        </motion.div>
    )
}

export default function NotesScreen({ onNext }) {
    return (
        <motion.div
            className="min-h-screen flex flex-col items-center px-4 py-12 relative z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
        >
            <motion.div
                className="text-center max-w-2xl mx-auto mb-8"
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 1 }}
            >
                <h1 className="text-3xl md:text-4xl text-pink-200 font-semibold leading-tight">
                    कुछ <span className="text-pink-400 font-bold">चिट्ठियाँ</span>, तुम्हारे लिए
                </h1>
                <p className="text-pink-300/70 text-sm mt-3 italic">हर कार्ड पर टैप करो 💌</p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full max-w-3xl">
                {heartNotes.map((note, i) => (
                    <NoteCard key={i} note={note} index={i} />
                ))}
            </div>

            <motion.div
                className="max-w-3xl mt-14 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.8, duration: 1 }}
            >
                <p className="text-pink-300/70 text-sm mb-4">और तुम्हारे सारे नाम...</p>
                <div className="flex flex-wrap justify-center gap-x-3 gap-y-2">
                    {nicknames.map((name, i) => (
                        <motion.span
                            key={name}
                            className={`${i % 5 === 0 ? "text-2xl text-pink-300 font-bold" : i % 3 === 0 ? "text-lg text-purple-300" : "text-base text-pink-200/80"}`}
                            initial={{ opacity: 0, scale: 0.6 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 2 + i * 0.08 }}
                            whileHover={{ scale: 1.15, rotate: -3 }}
                        >
                            {name}
                        </motion.span>
                    ))}
                </div>
                <p className="text-pink-200/80 text-sm mt-5">इन सारे नामों वाली, एक ही लड़की को, ढेर सारा प्यार।</p>
            </motion.div>

            <motion.button
                onClick={onNext}
                className="mt-10 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 hover:scale-105 shadow-lg flex items-center justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3.5 }}
            >
                <Heart className="w-5 h-5 mr-2 fill-current" />
                हम दोनों, हर अंदाज़ में
                <ArrowRight className="w-5 h-5 ml-2" />
            </motion.button>
        </motion.div>
    )
}
