import { AreaChart, BrainCircuit, Goal, Smile } from "lucide-react";

export function Solution() {
  return (
    <section id="solution" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto space-y-12 px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">The Solution</div>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
              Introducing Your Digital Habit Twin
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              A revolutionary tool that empowers you to understand, manage, and optimize your digital life.
            </p>
          </div>
        </div>
        <div className="mx-auto grid items-start gap-8 sm:max-w-4xl sm:grid-cols-2 md:gap-12 lg:max-w-5xl lg:grid-cols-4">
          <div className="grid gap-1 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <AreaChart className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-lg font-bold">Continuous Behavior Tracking</h3>
            <p className="text-sm text-muted-foreground">
              The system tracks and analyzes your digital interactions to build a detailed profile of your habits.
            </p>
          </div>
          <div className="grid gap-1 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <BrainCircuit className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-lg font-bold">Actionable Insights</h3>
            <p className="text-sm text-muted-foreground">
              We categorize your activities as productive or distracting, providing clear insights.
            </p>
          </div>
          <div className="grid gap-1 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Goal className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-lg font-bold">Personalized Guidance</h3>
            <p className="text-sm text-muted-foreground">
              Receive personalized advice and set goals to improve your focus and reduce distractions.
            </p>
          </div>
           <div className="grid gap-1 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Smile className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-lg font-bold">Empowering Well-being</h3>
            <p className="text-sm text-muted-foreground">
              Take control of your digital environment for better performance and well-being.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
