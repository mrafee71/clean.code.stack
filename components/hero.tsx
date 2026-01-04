import { Button } from "@/components/ui/button"
import { FaInstagram } from "react-icons/fa";
import Image from "next/image"


export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        {/* Pixel art profile */}
        <div className="relative inline-block">
          <div className="neon-border rounded-full p-1">
            <Image
              src="/pixel-art-hooded-coder-with-react-and-node-js-on-s.jpg"
              alt="clean.code.stack avatar"
              width={200}
              height={200}
              className="rounded-full"
            />
          </div>
        </div>

        {/* Brand name with glow effect */}
        <h1 className="text-3xl sm:text-4xl md:text-7xl font-bold tracking-tight">
          <span className="text-primary">clean</span>
          <span className="text-foreground">.</span>
          <span className="text-secondary">code</span>
          <span className="text-foreground">.</span>
          <span className="text-accent">stack</span>
        </h1>

        {/* Tagline */}
        <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Helping beginners write clean MERN code
        </p>

        {/* CTA Button */}
        <div className="pt-4">
          <a href="https://instagram.com/clean.code.stack" target="_blank" rel="noopener noreferrer">
            <Button
              size="lg"
              className="neon-border bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 transition-all duration-300 cursor-pointer"
            >
              <FaInstagram className="mr-2 h-5 w-5" />
              Follow on Instagram
            </Button>
          </a>
        </div>

        {/* Tech stack badges */}
        <div className="flex flex-wrap justify-center gap-3 pt-8">
          {["MongoDB", "Express", "React", "Node.js"].map((tech) => (
            <span
              key={tech}
              className="px-4 py-2 rounded-md bg-card border border-primary/50 text-primary text-sm font-medium hover:bg-primary hover:text-black transition-colors cursor-pointer"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
