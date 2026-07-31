"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle2, Clock, MapPin } from "lucide-react"
import Link from "next/link"

const samplePathways = [
  { text: "I'm facing eviction and don't know my rights", category: "Housing" },
  { text: "I need help paying my utility bills", category: "Financial Aid" },
  { text: "I want to vote but don't know how to register", category: "Civic" },
  { text: "I'm struggling to afford groceries this month", category: "Food Security" },
]

const sampleSteps = [
  { title: "Know your rights", description: "Review your state's tenant protection laws", completed: true },
  { title: "Document everything", description: "Keep records of all communication with your landlord", completed: true },
  { title: "Seek legal aid", description: "Contact local tenant rights organizations", completed: false },
  { title: "Explore emergency assistance", description: "Apply for rental assistance programs", completed: false },
]

export function PathwayPreview() {
  return (
    <section className="border-t border-border bg-card px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left content */}
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-primary">
              See it in action
            </p>
            <h2 className="mt-3 font-serif text-3xl tracking-tight text-foreground sm:text-4xl">
              Real problems, real pathways
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              No matter what you&apos;re facing, AVENUE meets you with understanding and gives you 
              a clear path forward — tailored to your location and situation.
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {samplePathways.map((pathway) => (
                <button
                  key={pathway.text}
                  className="rounded-full border border-border bg-background px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                >
                  {pathway.category}
                </button>
              ))}
            </div>

            <Button size="lg" className="mt-8 gap-2" asChild>
              <Link href="/pathway">
                Start your pathway
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          {/* Right preview card */}
          <div className="relative">
            <div className="rounded-2xl border border-border bg-background p-6 shadow-xl">
              {/* Mock input */}
              <div className="rounded-xl border border-border bg-muted/30 p-4">
                <p className="text-sm text-muted-foreground">You shared:</p>
                <p className="mt-1 font-medium text-foreground">
                  &ldquo;I&apos;m facing eviction and don&apos;t know my rights&rdquo;
                </p>
              </div>

              {/* Pathway steps */}
              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>Based on your location in Oakland, CA</span>
                </div>
                
                <h3 className="font-semibold text-foreground">Your pathway:</h3>
                
                <div className="space-y-3">
                  {sampleSteps.map((step, index) => (
                    <div key={index} className="flex items-start gap-3">
                      {step.completed ? (
                        <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                      ) : (
                        <div className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border-2 border-muted-foreground/30">
                          <span className="text-xs text-muted-foreground">{index + 1}</span>
                        </div>
                      )}
                      <div>
                        <p className={`text-sm font-medium ${step.completed ? 'text-muted-foreground line-through' : 'text-foreground'}`}>
                          {step.title}
                        </p>
                        <p className="text-xs text-muted-foreground">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Community bubble */}
              <div className="mt-6 flex items-center gap-3 rounded-xl bg-primary/10 p-4">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-background bg-muted text-xs font-medium text-muted-foreground">
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <p className="text-sm text-foreground">
                  <span className="font-semibold">12 neighbors</span> nearby shared similar concerns this month
                </p>
              </div>

              {/* Time estimate */}
              <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                <Clock className="h-3.5 w-3.5" />
                <span>Estimated time to complete: 2-3 days</span>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -right-4 -top-4 -z-10 h-full w-full rounded-2xl bg-primary/5" />
          </div>
        </div>
      </div>
    </section>
  )
}
