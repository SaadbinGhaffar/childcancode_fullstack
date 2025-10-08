import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-illustration');

  return (
    <section id="hero" className="container grid lg:grid-cols-2 place-items-center py-20 md:py-32 gap-10">
      <div className="text-center lg:text-start space-y-6">
        <main className="text-5xl md:text-6xl font-bold">
          <h1 className="inline">
            <span className="inline bg-gradient-to-r from-accent to-primary text-transparent bg-clip-text">
              Learn to Code
            </span>{' '}
            the Fun Way!
          </h1>
        </main>

        <p className="text-xl text-muted-foreground md:w-10/12 mx-auto lg:mx-0">
          Join Code Campus and kickstart your journey in tech. We offer fun, engaging, and hands-on courses in React, MERN Stack, Data Engineering, and more.
        </p>

        <div className="space-y-4 md:space-y-0 md:space-x-4">
          <Button className="w-full md:w-1/3" size="lg" asChild>
            <Link href="/#courses">View Courses</Link>
          </Button>
        </div>
      </div>

      {heroImage && (
        <div className="z-10">
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            width={600}
            height={400}
            className="rounded-2xl shadow-2xl -rotate-3 hover:rotate-0 transition-transform duration-300"
            data-ai-hint={heroImage.imageHint}
            priority
          />
        </div>
      )}

    </section>
  );
}
