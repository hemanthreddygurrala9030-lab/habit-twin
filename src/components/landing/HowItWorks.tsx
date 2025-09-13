import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SearchCode, PieChart, TrendingUp } from "lucide-react";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="w-full bg-secondary py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            From Data to Insight in 3 Simple Steps
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-xl">
            Our streamlined process makes it easy to gain control over your digital habits.
          </p>
        </div>
        <div className="relative">
          {/* Dotted line for desktop */}
          <div className="absolute left-1/2 top-12 hidden h-[calc(100%-6rem)] w-px -translate-x-1/2 bg-border lg:block" />

          <div className="grid gap-8 lg:grid-cols-3 lg:gap-12">
            <StepCard
              icon={<SearchCode className="h-8 w-8" />}
              step="Step 1"
              title="Analyze Your Digital Footprint"
              description="Log your digital activities, from work tasks to social media browsing, to create a comprehensive digital twin."
            />
            <StepCard
              icon={<PieChart className="h-8 w-8" />}
              step="Step 2"
              title="See Your Habits Visualized"
              description="Our AI categorizes your activities and presents them in easy-to-understand charts, revealing where your time truly goes."
            />
            <StepCard
              icon={<TrendingUp className="h-8 w-8" />}
              step="Step 3"
              title="Improve and Grow"
              description="Set personalized goals, receive actionable insights, and track your progress towards a more balanced and focused digital life."
            />
          </div>
        </div>
      </div>
    </section>
  );
}

interface StepCardProps {
  icon: React.ReactNode;
  step: string;
  title: string;
  description: string;
}

function StepCard({ icon, step, title, description }: StepCardProps) {
  return (
    <Card className="z-10 bg-background text-center">
      <CardHeader>
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
          {icon}
        </div>
        <p className="text-sm font-medium text-primary">{step}</p>
        <CardTitle className="font-headline">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
