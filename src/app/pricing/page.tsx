import { CheckCircle2 } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { courses } from '@/lib/courses';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';

export default function PricingPage() {
    const pricingImage = PlaceHolderImages.find((p) => p.id === 'pricing-hero');
  return (
    <div className="bg-background">
      <div className="container mx-auto py-16 md:py-24 px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold">
              Transparent{' '}
              <span className="bg-gradient-to-r from-accent to-primary text-transparent bg-clip-text">
                Pricing
              </span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Invest in your child's future with our straightforward pricing. No hidden fees, just pure value. We offer flexible options to fit your family's needs and budget.
            </p>
             <Button asChild size="lg">
                <Link href="#pricing-table">View Plans</Link>
             </Button>
          </div>
          <div className="flex justify-center animate-slide-in-right">
            {pricingImage && (
              <Image
                src={pricingImage.imageUrl}
                alt={pricingImage.description}
                width={500}
                height={500}
                className="rounded-2xl shadow-2xl aspect-square object-cover"
                data-ai-hint={pricingImage.imageHint}
              />
            )}
          </div>
        </div>

        <div id="pricing-table" className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <Card
              key={course.id}
              className="flex flex-col transform transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-primary/30"
            >
              <CardHeader className="text-center">
                <CardTitle className="text-3xl font-bold">{course.name}</CardTitle>
                <CardDescription className='text-base'>{course.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-between">
                <div className='mb-8'>
                    <p className="text-5xl font-bold text-center mb-4">
                    ${course.price}
                    </p>
                    <ul className="space-y-3 text-muted-foreground">
                        <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-5 h-5 text-primary" />
                            <span>{course.duration} curriculum</span>
                        </li>
                        <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-5 h-5 text-primary" />
                            <span>Live online classes</span>
                        </li>
                        <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-5 h-5 text-primary" />
                            <span>Project-based learning</span>
                        </li>
                        <li className="flex items-center gap-2">
                             <CheckCircle2 className="w-5 h-5 text-primary" />
                            <span>Certificate of completion</span>
                        </li>
                    </ul>
                </div>
              </CardContent>
              <CardFooter>
                 <Button className="w-full" size="lg">Enroll Now</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
