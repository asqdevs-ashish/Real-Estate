"use client"

import { motion } from "framer-motion"
import { MessageCircle } from "lucide-react"

export function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/919999999999?text=Hi%20A²%20Properties!%20I'm%20interested%20in%20your%20properties.%20Please%20share%20details."
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring" }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-full bg-[#25D366] text-white shadow-2xl hover:shadow-[#25D366]/30 transition-shadow"
    >
      <MessageCircle className="w-6 h-6" />
      <span className="font-medium hidden sm:inline">Quick Quote</span>
    </motion.a>
  )
}
