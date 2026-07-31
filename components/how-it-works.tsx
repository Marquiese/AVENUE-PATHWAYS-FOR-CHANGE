import { MessageSquare, Route, Users, TrendingUp } from "lucide-react"

const steps = [
  {
    icon: MessageSquare,
    title: "Share your situation",
    description: "Tell us what you're facing in your own words. No forms. No bureaucratic language. Just what's happening.",
  },
  {
    icon: Route,
    title: "Get your pathway",
    description: "Receive a clear, step-by-step guide tailored to your specific situation and location. Real resources, real next steps.",
  },
  {
    icon: Users,
    title: "Find your neighbors",
    description: "See how many people nearby expressed the same concern. Connect with your community. You're not alone.",
  },
  {
    icon: TrendingUp,
    title: "Make it heard",
    description: "When enough voices gather, we generate reports for city council and advocacy groups. Evidence they can't ignore.",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-t border-border bg-card px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-primary">
            How it works
          </p>
          <h2 className="mt-3 font-serif text-3xl tracking-tight text-foreground sm:text-4xl">
            From crisis to clarity in minutes
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            AVENUE was built for people who don&apos;t have time to navigate broken systems. 
            We meet you where you are and show you exactly where to go.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step.title} className="relative">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="absolute left-1/2 top-12 hidden h-px w-full bg-border lg:block" />
              )}
              
              <div className="relative flex flex-col items-center text-center">
                <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                  <step.icon className="h-7 w-7 text-primary" />
                </div>
                <div className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                  {index + 1}
                </div>
                <h3 className="mt-6 text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
