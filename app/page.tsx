import { HeroSection } from '@/components/sections/HeroSection'
import { FeaturesSection } from '@/components/sections/FeaturesSection'
import { Header } from '@/components/navigation/Header'
import { Footer } from '@/components/navigation/Footer'

export default function HomePage() {
  return (
    <main className="flex flex-col min-h-screen">
      <Header />
      <div className="flex-1">
        <HeroSection />
        <FeaturesSection />
      </div>
      <Footer />
    </main>
  )
}