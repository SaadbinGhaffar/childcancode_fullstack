import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Course } from '@/lib/types';

interface CourseCardProps {
  course: Course;
  onEnrollClick: (course: Course) => void;
}

export function CourseCard({ course, onEnrollClick }: CourseCardProps) {
  const { name, description, duration, price, icon: Icon } = course;

  return (
    <Card className="flex flex-col justify-between transform transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-primary/30 bg-card/80">
      <CardHeader>
        <div className="flex items-start justify-between mb-4">
          <CardTitle className="text-2xl font-bold">{name}</CardTitle>
          <div className="bg-primary/20 p-3 rounded-full transform transition-transform duration-300 group-hover:scale-110">
            <Icon className="w-8 h-8 text-primary" />
          </div>
        </div>
        <CardDescription className="text-base h-24 text-card-foreground/80">{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex justify-between items-center">
          <Badge variant="secondary" className="text-sm bg-secondary/80">{duration}</Badge>
          <p className="text-2xl font-bold text-primary">${price}</p>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full transition-all duration-300 hover:bg-accent hover:text-accent-foreground" variant="default" size="lg" onClick={() => onEnrollClick(course)}>
          Enroll Now
        </Button>
      </CardFooter>
    </Card>
  );
}
