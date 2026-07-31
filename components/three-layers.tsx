import { User, Users, Building } from "lucide-react"

const layers = [
  {
    icon: User,
    number: "01",
    title: "The Individual",
    description: "One person in crisis gets a clear, personalized pathway forward. A student. A renter. A parent. A first-time voter. No judgment, just direction.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Users,
    number: "02",
    title: "The Community",
    description: "Shared struggles surface. Neighbors find each other. Isolation breaks. People who felt invisible realize they were never alone.",
    color: "bg-accent/20 text-accent-foreground",
  },
  {
    icon: Building,
    number: "03",
    title: "The Institution",
    description: "When enough voices gather, AVENUE generates data reports for city council, housing authorities, and advocacy groups. Not anecdotes — evidence they cannot ignore.",
    color: "bg-secondary text-secondary-foreground",
  },
]

export function ThreeLayers() {
  return (
    <section className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-primary">
            The three layers
          </p>
          <h2 className="mt-3 font-serif text-3xl tracking-tight text-foreground sm:text-4xl">
            Individual to institutional
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            AVENUE doesn&apos;t just help you — it amplifies your voice alongside others facing the same challenges.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {layers.map((layer) => (
            <div
              key={layer.title}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 transition-all hover:border-primary/30 hover:shadow-lg"
            >
              <div className="absolute -right-4 -top-4 font-serif text-8xl text-muted/20">
                {layer.number}
              </div>
              <div className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-xl ${layer.color}`}>
                <layer.icon className="h-7 w-7" />
              </div>
              <h3 className="relative z-10 mt-6 text-xl font-semibold text-foreground">
                {layer.title}
              </h3>
              <p className="relative z-10 mt-3 leading-relaxed text-muted-foreground">
                {layer.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
