import type { Course } from '@/lib/types';
import { ReactIcon, MernIcon, DataEngIcon } from '@/components/icons';

export const courses: Course[] = [
  {
    id: 'react-foundations',
    name: 'React Foundations',
    description: 'Master the fundamentals of React, the most popular frontend library, and build modern, interactive web applications.',
    duration: '8 weeks',
    price: 299,
    icon: ReactIcon,
  },
  {
    id: 'mern-stack-pro',
    name: 'MERN Stack Pro',
    description: 'Go full-stack with MongoDB, Express, React, and Node.js. Learn to build and deploy complete web applications from scratch.',
    duration: '12 weeks',
    price: 499,
    icon: MernIcon,
  },
  {
    id: 'data-engineering-bootcamp',
    name: 'Data Engineering Bootcamp',
    description: 'Dive into the world of big data. Learn to build data pipelines, manage databases, and process large datasets with tools like Spark and Airflow.',
    duration: '16 weeks',
    price: 699,
    icon: DataEngIcon,
  },
];
