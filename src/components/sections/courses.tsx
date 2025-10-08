'use client';
import { useState } from 'react';
import { CourseCard } from '@/components/course-card';
import { courses } from '@/lib/courses';
import type { Course } from '@/lib/types';
import { EnrollmentDialog } from '@/components/enrollment-dialog';

export function Courses() {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleEnrollClick = (course: Course) => {
    setSelectedCourse(course);
    setIsDialogOpen(true);
  };

  return (
    <section id="courses" className="container py-24 sm:py-32 bg-secondary/50 rounded-3xl">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold">
          Our <span className="bg-gradient-to-r from-accent to-primary text-transparent bg-clip-text">Courses</span>
        </h2>
        <p className="md:w-3/4 mx-auto mt-4 text-xl text-muted-foreground">
          Choose from a variety of courses designed to take you from beginner to pro.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} onEnrollClick={handleEnrollClick} />
        ))}
      </div>

      {selectedCourse && (
        <EnrollmentDialog
          course={selectedCourse}
          open={isDialogOpen}
          onOpenChange={setIsDialogOpen}
        />
      )}
    </section>
  );
}
