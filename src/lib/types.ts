export type Course = {
  id: string;
  name: string;
  description: string;
  duration: string;
  price: number;
  icon: React.ElementType;
};

export type Testimonial = {
  id: string;
  name: string;
  course: string;
  review: string;
  avatar: string;
};
