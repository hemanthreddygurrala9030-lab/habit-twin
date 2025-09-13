import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const testimonials = [
  {
    id: 'testimonial1',
    name: "Alex Johnson",
    role: "Student",
    quote: "Digital Balance helped me focus on my studies by showing me exactly how much time I was wasting. The goal-setting feature is a game-changer for my productivity.",
  },
  {
    id: 'testimonial2',
    name: "Maria Garcia",
    role: "Remote Worker",
    quote: "As a remote worker, the line between work and life is blurry. This app gave me the clarity I needed to create a healthier work-life balance. I feel less burnt out.",
  },
  {
    id: 'testimonial3',
    name: "Sam Chen",
    role: "Creative Professional",
    quote: "My creativity requires deep focus. Digital Balance helped me carve out distraction-free time. The personalized insights are surprisingly accurate and helpful.",
  },
];


export function Testimonials() {
  return (
    <section id="testimonials" className="w-full bg-secondary py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            What Our Users Are Saying
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-xl">
            Real stories from people who transformed their digital habits.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial) => {
                const image = PlaceHolderImages.find(p => p.id === testimonial.id);
                return (
                    <Card key={testimonial.id} className="bg-background">
                        <CardHeader>
                            <div className="flex items-center space-x-4">
                                <Avatar>
                                    {image && <AvatarImage src={image.imageUrl} alt={image.description} data-ai-hint={image.imageHint} />}
                                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-semibold">{testimonial.name}</p>
                                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">"{testimonial.quote}"</p>
                        </CardContent>
                    </Card>
                )
            })}
        </div>
      </div>
    </section>
  );
}
