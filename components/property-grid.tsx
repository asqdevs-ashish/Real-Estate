"use client"

import { motion } from "framer-motion"
import { MapPin, Maximize, Shield, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const properties = [
  {
    id: 1,
    title: "Premium Residential Plot",
    location: "Sector 63A, Sohna",
    price: "₹45 Lac",
    area: "200 Sq. Yd.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&auto=format&fit=crop",
    featured: true,
    type: "Plot",
  },
  {
    id: 2,
    title: "Luxury 3BHK Floor",
    location: "Sector 65, Sohna",
    price: "₹85 Lac",
    area: "1800 Sq. Ft.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&auto=format&fit=crop",
    featured: false,
    type: "Flat",
  },
  {
    id: 3,
    title: "Commercial Shop",
    location: "Main Road, Sohna",
    price: "₹1.2 Cr",
    area: "450 Sq. Ft.",
    image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800&auto=format&fit=crop",
    featured: false,
    type: "Commercial",
  },
  {
    id: 4,
    title: "Farmhouse Plot",
    location: "Aravallis, Sohna",
    price: "₹2.5 Cr",
    area: "1 Acre",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop",
    featured: true,
    type: "Plot",
  },
  {
    id: 5,
    title: "4BHK Villa",
    location: "Sector 67, Sohna",
    price: "₹1.8 Cr",
    area: "3200 Sq. Ft.",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&auto=format&fit=crop",
    featured: false,
    type: "Villa",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}

export function PropertyGrid() {
  return (
    <section id="properties" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm uppercase tracking-widest font-medium">
            Featured Properties
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6 text-balance">
            Handpicked Investment
            <br />
            <span className="text-primary">Opportunities</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our curated selection of premium properties in Sohna&apos;s most sought-after locations.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {properties.map((property, index) => (
            <motion.div
              key={property.id}
              variants={itemVariants}
              className={`group relative rounded-xl overflow-hidden bg-card border border-border hover:border-primary/50 transition-all duration-300 ${
                index === 0 ? "md:col-span-2 md:row-span-2" : ""
              }`}
            >
              {/* Image */}
              <div className={`relative overflow-hidden ${index === 0 ? "h-80 md:h-full" : "h-64"}`}>
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                
                {/* Type Badge */}
                <span className="absolute top-4 left-4 px-3 py-1 text-xs font-medium bg-secondary text-secondary-foreground rounded-full">
                  {property.type}
                </span>
                
                {/* Price Tag */}
                <span className="absolute top-4 right-4 px-4 py-2 text-sm font-bold bg-primary text-primary-foreground rounded-lg">
                  {property.price}
                </span>
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className={`font-serif font-bold text-foreground mb-2 ${index === 0 ? "text-2xl md:text-3xl" : "text-xl"}`}>
                  {property.title}
                </h3>
                
                <div className="flex items-center gap-4 text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4 text-primary" />
                    {property.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Maximize className="w-4 h-4 text-primary" />
                    {property.area}
                  </span>
                </div>

                <Button
                  variant="outline"
                  className="w-full border-primary/50 text-foreground hover:bg-primary hover:text-primary-foreground transition-all group/btn"
                >
                  View Details
                  <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </Button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Features Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { icon: Shield, text: "RERA Approved" },
            { icon: MapPin, text: "Prime Locations" },
            { icon: Maximize, text: "Clear Titles" },
            { icon: Shield, text: "Legal Verified" },
          ].map((feature, index) => (
            <div
              key={index}
              className="flex items-center justify-center gap-3 p-4 rounded-lg bg-card border border-border"
            >
              <feature.icon className="w-5 h-5 text-primary" />
              <span className="text-sm text-muted-foreground">{feature.text}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
