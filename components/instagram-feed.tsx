import { Instagram } from "lucide-react"

export function InstagramFeed() {
  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-6 mb-12">
          <h2 className="text-3xl md:text-5xl font-bold">
            <span className="text-primary glow-text">Latest from Instagram</span>
          </h2>
          <p className="text-xl text-muted-foreground">Follow @clean.code.stack for daily MERN tips</p>
        </div>

        {/* Instagram embed placeholder */}
        <div className="neon-border rounded-lg bg-card border border-primary/30 p-8 md:p-12 text-center space-y-6">
          <Instagram className="h-16 w-16 text-primary mx-auto" />
          <p className="text-muted-foreground text-lg">Instagram feed will appear here</p>
          <a
            href="https://instagram.com/clean.code.stack"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-primary hover:text-primary/80 font-medium transition-colors"
          >
            Visit @clean.code.stack on Instagram →
          </a>
        </div>
      </div>
    </section>
  )
}
