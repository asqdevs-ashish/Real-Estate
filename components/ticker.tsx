"use client"

import { TrendingUp, MapPin, Award } from "lucide-react"

const stats = [
  { icon: TrendingUp, text: "15% Avg. Yearly Appreciation" },
  { icon: MapPin, text: "Direct Access to KMP & Delhi-Mumbai Expressway" },
  { icon: Award, text: "Hottest Investment Destination 2026" },
]

export function Ticker() {
  return (
    <section className="relative py-4 bg-secondary/20 border-y border-border overflow-hidden">
      <div className="animate-ticker flex whitespace-nowrap">
        {[...stats, ...stats, ...stats, ...stats].map((stat, index) => (
          <div
            key={index}
            className="flex items-center gap-3 mx-8"
          >
            <stat.icon className="w-5 h-5 text-primary flex-shrink-0" />
            <span className="text-sm md:text-base text-foreground font-medium">
              {stat.text}
            </span>
            <span className="text-primary mx-4">•</span>
          </div>
        ))}
      </div>
    </section>
  )
}
