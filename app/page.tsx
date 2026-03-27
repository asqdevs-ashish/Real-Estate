import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Ticker } from "@/components/ticker"
import { PropertyGrid } from "@/components/property-grid"
import { Calculator } from "@/components/calculator"
import { VideoTours } from "@/components/video-tours"
import { LeadForm } from "@/components/lead-form"
import { Testimonials } from "@/components/testimonials"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <Header />

      {/* Hero Section - Cinematic */}
      <Hero />

      {/* Growth Ticker */}
      <Ticker />

      {/* Bento Grid Property Showcase */}
      <PropertyGrid />

      {/* Investment Calculator */}
      <Calculator />

      {/* Video Tours Section */}
      <VideoTours />

      {/* Testimonials */}
      <Testimonials />

      {/* Lead Magnet Form */}
      <LeadForm />

      {/* Footer */}
      <Footer />

      {/* WhatsApp Floating Button */}
      <WhatsAppButton />
    </main>
  )
}
