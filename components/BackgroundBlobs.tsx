"use client"

import { motion } from "framer-motion"

export default function BackgroundBlobs() {
  return (
    <div className="fixed inset-0 overflow-hidden -z-10">

      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, -100, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
        }}
        className="
          absolute
          top-20
          left-20
          w-96
          h-96
          rounded-full
          bg-cyan-500/20
          blur-3xl
        "
      />

      <motion.div
        animate={{
          x: [0, -120, 0],
          y: [0, 120, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
        }}
        className="
          absolute
          bottom-20
          right-20
          w-[500px]
          h-[500px]
          rounded-full
          bg-blue-600/20
          blur-3xl
        "
      />

    </div>
  )
}