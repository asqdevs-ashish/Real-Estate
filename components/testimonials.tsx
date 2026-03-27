"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Quote, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"

const testimonials = [
  {
    id: 1,
    name: "Rajesh Sharma",
    role: "Businessman, Delhi",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&facepad=2",
    content: "I invested ₹35 Lac in a plot at Sector 63A three years ago. Today, it&apos;s worth over ₹60 Lac. A² Properties guided me through every step. Best investment decision of my life!",
    profit: "₹25 Lac",
    percentage: "71%",
  },
  {
    id: 2,
    name: "Priya Gupta",
    role: "IT Professional, Gurugram",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&facepad=2",
    content: "Being a first-time investor, I was nervous. The team at A² Properties made everything transparent and simple. My 3BHK floor has already appreciated 40% in just 2 years.",
    profit: "₹32 Lac",
    percentage: "40%",
  },
  {
    id: 3,
    name: "Vikram Singh",
    role: "NRI, USA",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&auto=format&fit=crop&facepad=2",
    content: "Managing property from abroad seemed impossible until I found A² Properties. Their virtual tours and documentation support made my investment completely hassle-free.",
    profit: "₹45 Lac",
    percentage: "55%",
  },
  {
    id: 4,
    name: "Anita Mehta",
    role: "Doctor, Faridabad",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&auto=format&fit=crop&facepad=2",
    content: "I purchased a commercial shop for my retirement planning. The rental income plus appreciation has exceeded all my expectations. Highly recommend A² Properties!",
    profit: "₹18 Lac",
    percentage: "48%",
  },
]

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-card/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm uppercase tracking-widest font-medium">
            Success Stories
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6 text-balance">
            Investor
            <br />
            <span className="text-primary">Testimonials</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Real stories from real investors who trusted us with their wealth.
          </p>
        </motion.div>

        {/* Testimonial Slider */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="glass rounded-2xl p-8 md:p-12"
              >
                <Quote className="w-12 h-12 text-primary/30 mb-6" />
                
                <p className="text-lg md:text-xl text-foreground leading-relaxed mb-8">
                  {testimonials[currentIndex].content.replace(/&apos;/g, "'")}
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  {/* Author */}
                  <div className="flex items-center gap-4">
                    <img
                      src={testimonials[currentIndex].image}
                      alt={testimonials[currentIndex].name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-primary"
                    />
                    <div>
                      <h4 className="font-serif font-bold text-foreground">
                        {testimonials[currentIndex].name}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {testimonials[currentIndex].role}
                      </p>
                    </div>
                  </div>

                  {/* Profit Stats */}
                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      <span className="text-xs text-muted-foreground block mb-1">Profit Made</span>
                      <span className="font-serif text-xl font-bold text-primary">
                        {testimonials[currentIndex].profit}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-secondary/30">
                      <TrendingUp className="w-4 h-4 text-primary" />
                      <span className="font-bold text-foreground">
                        +{testimonials[currentIndex].percentage}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <Button
                variant="outline"
                size="icon"
                onClick={prev}
                className="border-primary/50 text-foreground hover:bg-primary/10 hover:border-primary"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>

              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? "w-8 bg-primary"
                        : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                    }`}
                  />
                ))}
              </div>

              <Button
                variant="outline"
                size="icon"
                onClick={next}
                className="border-primary/50 text-foreground hover:bg-primary/10 hover:border-primary"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
