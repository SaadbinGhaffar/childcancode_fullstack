import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { testimonials } from '@/lib/testimonials';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

export function Testimonials() {
  return (
    <section id="testimonials" className="container py-24 sm:py-32">
      <div className="text-center mb-16 animate-fade-in">
        <h2 className="text-3xl md:text-4xl font-bold">
          What Our <span className="bg-gradient-to-r from-accent to-primary text-transparent bg-clip-text">Students</span> Say
        </h2>
        <p className="md:w-3/4 mx-auto mt-4 text-xl text-muted-foreground">
          Real stories from students who have transformed their careers with us.
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-8 animate-fade-in">
        {testimonials.map((testimonial) => {
          const image = PlaceHolderImages.find((p) => p.id === testimonial.avatar);
          return (
            <Card key={testimonial.id} className="bg-card/80 shadow-md transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
              <CardContent className="pt-6">
                <blockquote className="text-lg italic text-card-foreground/90">
                  "{testimonial.review}"
                </blockquote>
              </CardContent>
              <CardHeader>
                <div className="flex items-center gap-4">
                  <Avatar>
                    {image && (
                      <AvatarImage asChild>
                        <Image
                           src={image.imageUrl}
                           alt={image.description}
                           width={40}
                           height={40}
                           data-ai-hint={image.imageHint}
                        />
                      </AvatarImage>
                    )}
                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-base font-bold">{testimonial.name}</CardTitle>
                    <CardDescription>{testimonial.course}</CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
