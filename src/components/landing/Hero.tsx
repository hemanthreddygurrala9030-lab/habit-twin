import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero');

  return (
    <section className="relative w-full py-12 md:py-24 lg:py-32 xl:py-48">
       {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover object-center opacity-10"
          data-ai-hint={heroImage.imageHint}
          priority
        />
      )}
      <div className="container relative z-10 px-4 md:px-6">
        <div className="flex flex-col items-center space-y-4 text-center">
          <div className="space-y-2">
            <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
              Your Digital Twin. Your Digital Balance.
            </h1>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
              Digital Balance models your personal behaviors through digital simulations to help you improve awareness and
              achieve digital well-being.
            </p>
          </div>
          <div className="space-x-4">
            <Button asChild size="lg">
              <Link href="/dashboard">Get Started for Free</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
