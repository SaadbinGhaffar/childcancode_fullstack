import Image from 'next/image';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { faqItems } from '@/lib/faq';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function FaqPage() {
    const faqImage = PlaceHolderImages.find((p) => p.id === 'faq-hero');
  return (
    <div className="bg-background">
      <div className="container mx-auto py-16 md:py-24 px-4 md:px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold">
            Frequently Asked{' '}
            <span className="bg-gradient-to-r from-accent to-primary text-transparent bg-clip-text">
              Questions
            </span>
          </h1>
          <p className="md:w-3/4 mx-auto mt-4 text-xl text-muted-foreground">
            Got questions? We've got answers. Here are some of the most common inquiries we receive.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="flex justify-center animate-slide-in-left">
                {faqImage && (
                <Image
                    src={faqImage.imageUrl}
                    alt={faqImage.description}
                    width={500}
                    height={500}
                    className="rounded-2xl shadow-2xl aspect-square object-cover"
                    data-ai-hint={faqImage.imageHint}
                />
                )}
            </div>
            <div className="animate-slide-in-right">
            <Accordion type="single" collapsible className="w-full glass-effect p-6 rounded-lg">
              {faqItems.map((item, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                  <AccordionTrigger className="text-lg font-semibold text-left hover:no-underline">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </div>
  );
}