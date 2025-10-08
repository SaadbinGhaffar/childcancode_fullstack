import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function AboutPage() {
  const aboutImage = PlaceHolderImages.find((p) => p.id === 'about-us-image');

  return (
    <div className="bg-background">
      <div className="container mx-auto py-16 md:py-24 px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold">
              About{' '}
              <span className="bg-gradient-to-r from-accent to-primary text-transparent bg-clip-text">
                ChildCanCode
              </span>
            </h1>
            <p className="text-lg text-muted-foreground">
              ChildCanCode was founded on a simple principle: coding is the new literacy, and every child deserves the chance to be fluent. We believe that learning to code is not just about technology; it's about empowering children with the tools for creative expression, problem-solving, and critical thinking.
            </p>
            <p className="text-lg text-muted-foreground">
              Our mission is to make coding education accessible, engaging, and incredibly fun for kids everywhere. We've designed a curriculum that feels more like play than work, packed with projects that spark imagination and build real-world skills. From building their first game to launching a full-stack application, our students are not just learning—they're creating.
            </p>
            <p className="text-lg text-muted-foreground">
              Our team of passionate educators and tech industry veterans is dedicated to mentoring the next generation of innovators. We provide a supportive, collaborative environment where curiosity is celebrated and every question is an opportunity to learn.
            </p>
          </div>
          <div className="flex justify-center">
             {aboutImage && (
              <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                width={500}
                height={500}
                className="rounded-full shadow-2xl aspect-square object-cover"
                data-ai-hint={aboutImage.imageHint}
              />
             )}
          </div>
        </div>
      </div>
    </div>
  );
}
