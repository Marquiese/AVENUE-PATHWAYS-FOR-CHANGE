import { Quote } from "lucide-react"

const testimonials = [
  {
    quote: "I thought I was the only one struggling with my landlord. Turns out 23 of my neighbors were dealing with the same thing. We organized together.",
    name: "Maria R.",
    location: "Oakland, CA",
    context: "Renter facing unfair eviction",
  },
  {
    quote: "AVENUE didn't just tell me where to vote — it walked me through every step, from registration to finding my polling place. First time voting at 34.",
    name: "James T.",
    location: "Detroit, MI",
    context: "First-time voter",
  },
  {
    quote: "When my hours got cut, I didn't know help existed. AVENUE connected me to three programs I qualified for that I never would have found on my own.",
    name: "Chen L.",
    location: "Houston, TX",
    context: "Worker needing financial assistance",
  },
]

export function CommunitySection() {
  return (
    <section id="community" className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-primary">
            Community voices
          </p>
          <h2 className="mt-3 font-serif text-3xl tracking-tight text-foreground sm:text-4xl">
            You were never alone
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Every day, people use AVENUE to find their pathway and discover their community. 
            These are their stories.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="relative rounded-2xl border border-border bg-card p-6"
            >
              <Quote className="h-8 w-8 text-primary/20" />
              <p className="mt-4 text-foreground leading-relaxed">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <div className="mt-6 border-t border-border pt-4">
                <p className="font-semibold text-foreground">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                <p className="mt-1 text-xs text-primary">{testimonial.context}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats — ILLUSTRATIVE. These three figures are not measured. Either
            wire them to real counts or keep the caption below; do not ship them
            unlabelled, because the institutional pitch rests on data credibility. */}
        <div className="mt-16 grid gap-8 rounded-2xl border border-border bg-card p-8 sm:grid-cols-3">
          <div className="text-center">
            <p className="font-serif text-4xl text-primary">12,847</p>
            <p className="mt-1 text-sm text-muted-foreground">Pathways created</p>
          </div>
          <div className="text-center">
            <p className="font-serif text-4xl text-primary">2,341</p>
            <p className="mt-1 text-sm text-muted-foreground">Community connections</p>
          </div>
          <div className="text-center">
            <p className="font-serif text-4xl text-primary">89</p>
            <p className="mt-1 text-sm text-muted-foreground">City reports generated</p>
          </div>
        </div>
        <p className="mt-3 text-center text-xs text-muted-foreground">
          Illustrative figures from the current prototype build.
        </p>
      </div>
    </section>
  )
}
