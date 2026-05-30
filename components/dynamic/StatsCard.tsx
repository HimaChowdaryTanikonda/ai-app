import { motion } from "framer-motion"

type Props = {
  [key: string]: any
}

export default function StatsCard({
  title,
  value,
}: Props) {
  return (
    <motion.div
      whileHover={{
        y: -5,
        scale: 1.02,
      }}
      className="
        bg-white/5
        backdrop-blur-xl
        border
        border-white/10
        rounded-3xl
        p-6
      "
    >
      <p className="text-slate-400">
        {title}
      </p>

      <h2
        className="
          text-4xl
          font-black
          text-white
          mt-3
        "
      >
        {value}
      </h2>
    </motion.div>
  )
}