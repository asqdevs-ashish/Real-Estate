"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Play, Calendar, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

const tours = [
  {
    id: 1,
    title: "Sector 63A Aerial View",
    location: "Premium Plots",
    thumbnail: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&auto=format&fit=crop",
    duration: "3:45",
  },
  {
    id: 2,
    title: "Luxury Floors Walkthrough",
    location: "Sector 65",
    thumbnail: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&auto=format&fit=crop",
    duration: "5:20",
  },
  {
    id: 3,
    title: "Infrastructure Development",
    location: "Sohna Road",
    thumbnail: "https://images.unsplash.com/photo-1448630360428-65456885c650?w=800&auto=format&fit=crop",
    duration: "4:15",
  },
]

export function VideoTours() {
  const [activeVideo, setActiveVideo] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)

  return (
    <section id="tours" className="py-20 md:py-28 bg-card/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm uppercase tracking-widest font-medium">
            Virtual Experience
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6 text-balance">
            Drone Site
            <br />
            <span className="text-primary">Tours</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Experience our properties from above. Get a bird&apos;s eye view of your future investment.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Video Player */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="relative aspect-video rounded-2xl overflow-hidden group">
              <img
                src={tours[activeVideo].thumbnail}
                alt={tours[activeVideo].title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-background/40 flex items-center justify-center">
                <motion.button
                  onClick={() => setIsPlaying(!isPlaying)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-20 h-20 rounded-full bg-primary flex items-center justify-center shadow-2xl"
                >
                  <Play className="w-8 h-8 text-primary-foreground ml-1" fill="currentColor" />
                </motion.button>
              </div>
              
              {/* Video Info Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background to-transparent">
                <h3 className="font-serif text-2xl font-bold text-foreground mb-2">
                  {tours[activeVideo].title}
                </h3>
                <div className="flex items-center gap-4 text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4 text-primary" />
                    {tours[activeVideo].location}
                  </span>
                  <span>{tours[activeVideo].duration}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Video List & CTA */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            {tours.map((tour, index) => (
              <button
                key={tour.id}
                onClick={() => setActiveVideo(index)}
                className={`w-full text-left p-4 rounded-xl transition-all duration-300 ${
                  activeVideo === index
                    ? "bg-primary/10 border border-primary"
                    : "bg-card border border-border hover:border-primary/50"
                }`}
              >
                <div className="flex gap-4">
                  <div className="relative w-24 h-16 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={tour.thumbnail}
                      alt={tour.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-background/40">
                      <Play className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground mb-1">{tour.title}</h4>
                    <p className="text-sm text-muted-foreground">{tour.duration}</p>
                  </div>
                </div>
              </button>
            ))}

            {/* Schedule CTA */}
            <div className="mt-6 p-6 rounded-xl glass">
              <Calendar className="w-10 h-10 text-primary mb-4" />
              <h4 className="font-serif text-xl font-bold text-foreground mb-2">
                Want a Personal Tour?
              </h4>
              <p className="text-sm text-muted-foreground mb-4">
                Schedule a virtual walkthrough with our property experts.
              </p>
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                Schedule Virtual Tour
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
