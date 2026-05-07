import { motion } from "framer-motion";

export function BotanicalLeaf({ className = "" }: { className?: string }) {
  return (
    <motion.svg
      initial={{ opacity: 0, rotate: -10 }}
      whileInView={{ opacity: 1, rotate: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`absolute ${className} text-accent`}
      width="120"
      height="120"
      viewBox="0 0 120 120"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M60 110C60 110 20 80 20 50C20 30 35 15 50 15C58 15 60 25 60 25C60 25 62 15 70 15C85 15 100 30 100 50C100 80 60 110 60 110Z"
        stroke="rgba(123,94,167,0.4)"
        strokeWidth="2"
        fillOpacity="0.8"
      />
      <path
        d="M60 25C60 25 60 70 60 105"
        stroke="rgba(123,94,167,0.4)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </motion.svg>
  );
}

export function FloatingCircle({ className = "", delay = 0 }: { className?: string, delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={`absolute rounded-full bg-accent border border-primary/30 ${className}`}
    />
  );
}
