import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { FeaturedContent } from "@/components/featured-content"
import { LeadMagnet } from "@/components/lead-magnet"
import { InstagramFeed } from "@/components/instagram-feed"
import { Footer } from "@/components/footer"
import { MatrixRain } from "@/components/matrix-rain"
import { Button } from "@/components/ui/button"
import { FaInstagram } from "react-icons/fa";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background overflow-hidden">
      <div className="fixed top-10 right-4 md:right-0 z-100">
        {/* Add any fixed elements like social media icons here if needed */}
        <a href="https://instagram.com/clean.code.stack" target="_blank" rel="noopener noreferrer" className="">
            <button
              className="flex items-center bg-[linear-gradient(45deg,#FFD600,#FF7A00,#FF0069,#D300C5,#7638FA)] text-white text-lg px-2 md:pl-8 md:pr-2 py-2 md:py-3 transition-all duration-300 cursor-pointer rounded-2xl md:rounded-none md:rounded-s-4xl"
            >
              <FaInstagram className="md:mr-2 h-5 w-5" />
              <span className="hidden md:block">Follow on Instagram</span>
            </button>
        </a>
      </div>
      <MatrixRain />
      <div className="relative z-10">
        <Hero />
        {/* <About />
        <FeaturedContent />
        <LeadMagnet />
        <InstagramFeed />
        <Footer /> */}
      </div>
    </main>
  )
}
