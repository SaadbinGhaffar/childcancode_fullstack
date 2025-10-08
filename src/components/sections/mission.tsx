import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb, Code, BrainCircuit } from 'lucide-react';

const features = [
  {
    icon: <Lightbulb className="w-10 h-10 text-primary" />,
    title: 'Spark Curiosity',
    description: 'We ignite a passion for technology and innovation through playful, project-based learning that feels like a game.',
  },
  {
    icon: <Code className="w-10 h-10 text-primary" />,
    title: 'Build Real Skills',
    description: 'Our curriculum covers in-demand technologies, giving students practical skills for the future of work.',
  },
  {
    icon: <BrainCircuit className="w-10 h-10 text-primary" />,
    title: 'Develop Critical Thinking',
    description: 'Coding teaches problem-solving and logical reasoning, empowering kids to think creatively and analytically.',
  },
];

export function Mission() {
  return (
    <section id="mission" className="bg-secondary/30 py-24 sm:py-32">
      <div className="container animate-fade-in">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">
            Our{' '}
            <span className="bg-gradient-to-r from-accent to-primary text-transparent bg-clip-text">
              Mission
            </span>
          </h2>
          <p className="md:w-3/4 mx-auto mt-4 text-xl text-muted-foreground">
            To empower the next generation of creators, thinkers, and innovators.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <Card key={feature.title} className="text-center bg-card/80 transform transition-all duration-300 hover:-translate-y-2 hover:shadow-lg">
              <CardHeader>
                <div className="mx-auto bg-primary/20 p-4 rounded-full w-fit group-hover:animate-bounce-slow">
                    {feature.icon}
                </div>
                <CardTitle className="text-2xl font-bold pt-4">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
