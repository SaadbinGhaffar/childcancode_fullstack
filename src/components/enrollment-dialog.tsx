'use client';
import { useFormState, useFormStatus } from 'react-dom';
import { useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import { enrollInCourse } from '@/lib/actions';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Loader2, CreditCard } from 'lucide-react';
import type { Course } from '@/lib/types';

interface EnrollmentDialogProps {
  course: Course;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const initialState = {
  message: '',
  errors: undefined,
};

function SubmitButton({ course }: { course: Course }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" size="lg" disabled={pending}>
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : `Pay $${course.price} and Enroll`}
    </Button>
  );
}

export function EnrollmentDialog({ course, open, onOpenChange }: EnrollmentDialogProps) {
  const { toast } = useToast();
  const [state, formAction] = useFormState(enrollInCourse, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message && !state.errors) {
      toast({
        title: 'Enrollment Successful!',
        description: state.message,
        variant: "default",
      });
      onOpenChange(false);
      formRef.current?.reset();
    } else if (state.message && state.errors) {
      toast({
        title: 'Enrollment Failed',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, toast, onOpenChange]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-2xl">Enroll in {course.name}</DialogTitle>
          <DialogDescription>
            Complete your payment to start your learning journey. This is a mock payment form.
          </DialogDescription>
        </DialogHeader>
        <form ref={formRef} action={formAction} className="space-y-4">
          <input type="hidden" name="courseName" value={course.name} />
          <input type="hidden" name="amount" value={course.price} />
          
          <div className="space-y-2">
            <Label htmlFor="name-enroll">Full Name</Label>
            <Input id="name-enroll" name="name" placeholder="Your Name" required />
            {state.errors?.name && <p className="text-sm text-destructive">{state.errors.name[0]}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email-enroll">Email</Label>
            <Input id="email-enroll" name="email" type="email" placeholder="your@email.com" required />
            {state.errors?.email && <p className="text-sm text-destructive">{state.errors.email[0]}</p>}
          </div>

          <div className="space-y-2">
            <Label>Payment Details</Label>
            <div className="relative">
              <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input name="cardNumber" placeholder="0000 0000 0000 0000" className="pl-10" required />
            </div>
             {state.errors?.cardNumber && <p className="text-sm text-destructive">{state.errors.cardNumber[0]}</p>}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Input name="expiryDate" placeholder="MM / YY" required />
                {state.errors?.expiryDate && <p className="text-sm text-destructive">{state.errors.expiryDate[0]}</p>}
              </div>
              <div>
                <Input name="cvc" placeholder="CVC" required />
                {state.errors?.cvc && <p className="text-sm text-destructive">{state.errors.cvc[0]}</p>}
              </div>
            </div>
          </div>
          
          <DialogFooter className="pt-4">
            <SubmitButton course={course} />
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
