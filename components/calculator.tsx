"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { TrendingUp, IndianRupee, Calendar } from "lucide-react"
import { Slider } from "@/components/ui/slider"

export function Calculator() {
  const [investment, setInvestment] = useState(50)
  const [years, setYears] = useState(5)
  
  const appreciationRate = 0.15 // 15% yearly
  const futureValue = investment * Math.pow(1 + appreciationRate, years)
  const profit = futureValue - investment
  const profitPercentage = ((futureValue - investment) / investment) * 100

  return (
    <section id="calculator" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm uppercase tracking-widest font-medium">
            Investment Calculator
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6 text-balance">
            Calculate Your
            <br />
            <span className="text-primary">Expected Returns</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            See how your investment grows with Sohna&apos;s consistent 15% yearly appreciation.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          {/* Glassmorphism Card */}
          <div className="glass rounded-2xl p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Input Section */}
              <div className="space-y-10">
                {/* Investment Amount */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <label className="flex items-center gap-2 text-foreground font-medium">
                      <IndianRupee className="w-5 h-5 text-primary" />
                      Investment Amount
                    </label>
                    <span className="text-2xl font-serif font-bold text-primary">
                      ₹{investment} Lac
                    </span>
                  </div>
                  <Slider
                    value={[investment]}
                    onValueChange={(value) => setInvestment(value[0])}
                    min={10}
                    max={500}
                    step={5}
                    className="[&_[role=slider]]:bg-primary [&_[role=slider]]:border-primary [&_.bg-primary]:bg-primary"
                  />
                  <div className="flex justify-between mt-2 text-sm text-muted-foreground">
                    <span>₹10 Lac</span>
                    <span>₹5 Cr</span>
                  </div>
                </div>

                {/* Investment Period */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <label className="flex items-center gap-2 text-foreground font-medium">
                      <Calendar className="w-5 h-5 text-primary" />
                      Investment Period
                    </label>
                    <span className="text-2xl font-serif font-bold text-primary">
                      {years} Years
                    </span>
                  </div>
                  <Slider
                    value={[years]}
                    onValueChange={(value) => setYears(value[0])}
                    min={1}
                    max={15}
                    step={1}
                    className="[&_[role=slider]]:bg-primary [&_[role=slider]]:border-primary [&_.bg-primary]:bg-primary"
                  />
                  <div className="flex justify-between mt-2 text-sm text-muted-foreground">
                    <span>1 Year</span>
                    <span>15 Years</span>
                  </div>
                </div>
              </div>

              {/* Results Section */}
              <div className="flex flex-col justify-center">
                <div className="space-y-6">
                  {/* Future Value */}
                  <div className="p-6 rounded-xl bg-background/50 border border-primary/30">
                    <div className="flex items-center gap-2 text-muted-foreground mb-2">
                      <TrendingUp className="w-5 h-5 text-primary" />
                      <span className="text-sm">Future Value</span>
                    </div>
                    <motion.span
                      key={futureValue}
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="font-serif text-4xl md:text-5xl font-bold text-primary"
                    >
                      ₹{futureValue.toFixed(1)} Lac
                    </motion.span>
                  </div>

                  {/* Stats Row */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-secondary/30 border border-border">
                      <span className="text-sm text-muted-foreground block mb-1">
                        Expected Profit
                      </span>
                      <span className="font-serif text-xl font-bold text-foreground">
                        ₹{profit.toFixed(1)} Lac
                      </span>
                    </div>
                    <div className="p-4 rounded-xl bg-secondary/30 border border-border">
                      <span className="text-sm text-muted-foreground block mb-1">
                        Total Growth
                      </span>
                      <span className="font-serif text-xl font-bold text-foreground">
                        {profitPercentage.toFixed(0)}%
                      </span>
                    </div>
                  </div>

                  {/* Disclaimer */}
                  <p className="text-xs text-muted-foreground text-center">
                    *Based on historical appreciation rates. Actual returns may vary.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
