"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Heart, ArrowRight, X } from "lucide-react"

const STICKER_COUNT = 22 // sticker 23 is the travel one, shown separately
const stickers = Array.from({ length: STICKER_COUNT }, (_, i) => `/stickers/${i + 1}.jpg`)

export default function StickerScreen({ onNext }) {
    const [zoom, setZoom] = useState(null)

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
                <p className="text-xs tracking-[0.3em] uppercase text-pink-300/60 mb-2">Stickers of us</p>
                <h1 className="text-3xl md:text-4xl text-pink-200 font-semibold leading-tight">
                    हम दोनों, <span className="text-pink-400 font-bold">हर अंदाज़ में</span>
                </h1>
            </motion.div>

            <div className="grid grid-cols-3 md:grid-cols-4 gap-3 md:gap-4 w-full max-w-3xl">
                {stickers.map((src, i) => (
                    <motion.button
                        key={src}
                        onClick={() => setZoom(src)}
                        className="rounded-2xl overflow-hidden bg-[#f6efe4] shadow-lg"
                        initial={{ opacity: 0, scale: 0.5, rotate: (i % 2 ? 6 : -6) }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ delay: 0.5 + i * 0.06, type: "spring", stiffness: 160, damping: 14 }}
                        whileHover={{ scale: 1.08, rotate: i % 2 ? 3 : -3, zIndex: 5 }}
                    >
                        <img src={src} alt="sticker of us" className="w-full aspect-square object-cover" loading="lazy" />
                    </motion.button>
                ))}
            </div>

            {/* आगे का सफ़र */}
            <motion.div
                className="max-w-xl w-full mt-14 text-center"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2, duration: 1 }}
            >
                <p className="text-xs tracking-[0.3em] uppercase text-pink-300/60 mb-2">Our next chapters</p>
                <h2 className="text-2xl md:text-3xl text-pink-200 font-semibold mb-5">आगे का सफ़र</h2>
                <img src="/stickers/23.jpg" alt="our travel list" className="w-64 md:w-80 mx-auto rounded-3xl shadow-2xl" />
                <p className="text-pink-100/85 mt-5 leading-relaxed">
                    तुम्हें भी घूमना पसंद है, और मुझे भी। पहाड़, लंबी सड़कें, मंदिर, समंदर, और एक दिन पूरी दुनिया।
                    मैं चाहता हूँ कि ये सारी जगहें हम साथ देखें, एक-एक करके, हाथ में हाथ लिए।
                </p>
                <p className="text-pink-300 font-semibold mt-3">रिया, हमारी कहानी का अगला पन्ना, किसी नई जगह पर लिखेंगे।</p>
            </motion.div>

            <motion.button
                onClick={onNext}
                className="mt-10 bg-gradient-to-r from-pink-500 via-pink-600 to-red-500 hover:from-pink-600 hover:to-red-600 text-white px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 hover:scale-105 shadow-2xl flex items-center justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.5 }}
            >
                <Heart className="w-5 h-5 mr-2 fill-current heartbeat-animation" />
                आख़िरी बात...
                <ArrowRight className="w-5 h-5 ml-2" />
            </motion.button>

            <AnimatePresence>
                {zoom && (
                    <motion.div
                        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-6"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setZoom(null)}
                    >
                        <motion.img
                            src={zoom}
                            alt="sticker of us"
                            className="max-w-full max-h-[80vh] rounded-3xl shadow-2xl"
                            initial={{ scale: 0.6 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.6 }}
                        />
                        <X className="absolute top-6 right-6 w-8 h-8 text-white/70" />
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    )
}
