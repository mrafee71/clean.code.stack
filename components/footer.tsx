import { Github, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Footer() {
  return (
    <footer className="py-16 px-4 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">
              <span className="text-primary">clean</span>
              <span className="text-foreground">.</span>
              <span className="text-secondary">code</span>
              <span className="text-foreground">.</span>
              <span className="text-accent">stack</span>
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Helping beginners write clean MERN code, one post at a time.
            </p>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">Newsletter</h4>
            <p className="text-sm text-muted-foreground">Get weekly MERN tips delivered to your inbox</p>
            <form className="flex gap-2">
              <Input
                type="email"
                placeholder="your@email.com"
                className="bg-input border-border text-foreground placeholder:text-muted-foreground"
              />
              <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Mail className="h-4 w-4" />
              </Button>
            </form>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">Connect</h4>
            <div className="flex flex-col gap-3">
              <a
                href="https://github.com/clean-code-stack"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <Github className="h-5 w-5" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            Made with <span className="text-primary">clean code</span> · © 2025 clean.code.stack
          </p>
        </div>
      </div>
    </footer>
  )
}
