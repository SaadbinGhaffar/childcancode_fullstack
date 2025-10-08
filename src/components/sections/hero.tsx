import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-illustration');

  return (
    <section id="hero" className="container grid lg:grid-cols-2 place-items-center py-20 md:py-32 gap-10">
      <div className="text-center lg:text-start space-y-6 animate-slide-in-left">
        <main className="text-5xl md:text-6xl font-bold">
          <h1 className="inline">
            <span className="inline bg-gradient-to-r from-accent to-primary text-transparent bg-clip-text">
              Unlock Your Child's
            </span>{' '}
            Creative Potential
          </h1>
        </main>

        <p className="text-xl text-muted-foreground md:w-10/12 mx-auto lg:mx-0">
          At ChildCanCode, we make learning to code a fun-filled adventure. Our engaging courses in React, MERN Stack, and Data Engineering are designed to turn curiosity into creation.
        </p>

        <div className="space-y-4 md:space-y-0 md:space-x-4">
          <Button className="w-full md:w-1/3 transform transition-transform duration-300 hover:scale-105" size="lg" asChild>
            <Link href="/#courses">Explore Courses</Link>
          </Button>
           <Button className="w-full md:w-1/3 transform transition-transform duration-300 hover:scale-105" size="lg" asChild variant="outline">
            <Link href="/about">Learn More</Link>
          </Button>
        </div>
      </div>

      {heroImage && (
        <div className="z-10 animate-slide-in-right">
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            width={600}
            height={400}
            className="rounded-2xl shadow-2xl -rotate-3 transition-transform duration-500 hover:rotate-3 hover:scale-105"
            data-ai-hint={heroImage.imageHint}
            priority
          />
        </div>
      )}

    </section>
  );
}
