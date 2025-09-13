import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Problem() {
    const problemImage = PlaceHolderImages.find(p => p.id === 'problem');
  return (
    <section id="problem" className="w-full bg-secondary py-12 md:py-24 lg:py-32">
      <div className="container mx-auto grid items-center gap-6 px-4 md:px-6 lg:grid-cols-2 lg:gap-10">
        <div className="space-y-4">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">The Problem</div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Overwhelmed by Digital Distractions?
          </h2>
          <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            In today's hyper-connected world, our attention is constantly under siege. This digital noise takes a toll on our focus, productivity, and overall well-being.
          </p>
          <ul className="grid gap-4">
            <li className="flex items-start space-x-3">
              <Checkmark />
              <div>
                <h3 className="font-semibold">Attention Fragmented</h3>
                <p className="text-sm text-muted-foreground">Constant notifications and social media addiction reduce productivity.</p>
              </div>
            </li>
            <li className="flex items-start space-x-3">
              <Checkmark />
              <div>
                <h3 className="font-semibold">Mental Fatigue</h3>
                <p className="text-sm text-muted-foreground">Unchecked digital habits lead to stress and burnout.</p>
              </div>
            </li>
            <li className="flex items-start space-x-3">
              <Checkmark />
              <div>
                <h3 className="font-semibold">Lost in Data</h3>
                <p className="text-sm text-muted-foreground">The lack of a tool to visualize digital habits prevents corrective action.</p>
              </div>
            </li>
          </ul>
        </div>
        <div className="flex items-center justify-center">
            {problemImage && (
                <Image
                    src={problemImage.imageUrl}
                    alt={problemImage.description}
                    width={600}
                    height={400}
                    className="rounded-xl shadow-2xl"
                    data-ai-hint={problemImage.imageHint}
                />
            )}
        </div>
      </div>
    </section>
  );
}

const Checkmark = () => (
    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/20 text-primary">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><polyline points="20 6 9 17 4 12"></polyline></svg>
    </div>
)
