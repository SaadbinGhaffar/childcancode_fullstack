'use server';

import { z } from 'zod';

const contactFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Please enter a valid email.'),
  message: z.string().min(10, 'Message must be at least 10 characters.'),
});

const enrollFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Please enter a valid email.'),
  courseName: z.string(),
  amount: z.number(),
  cardNumber: z.string().refine((val) => /^\d{16}$/.test(val), 'Invalid card number.'),
  expiryDate: z.string().refine((val) => /^(0[1-9]|1[0-2])\s*\/\s*\d{2}$/.test(val), 'Invalid expiry date (MM/YY).'),
  cvc: z.string().refine((val) => /^\d{3,4}$/.test(val), 'Invalid CVC.'),
});


export async function submitContactForm(prevState: any, formData: FormData) {
  try {
    const validatedFields = contactFormSchema.safeParse({
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message'),
    });

    if (!validatedFields.success) {
      return {
        message: 'Validation failed. Please check your inputs.',
        errors: validatedFields.error.flatten().fieldErrors,
      };
    }
    
    // In a real app, you would save this to Firestore
    console.log('Contact form submitted:', validatedFields.data);
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate DB write

    return { message: 'Thank you for your message! We will get back to you soon.' };
  } catch (e) {
    return { message: 'An unexpected error occurred.' };
  }
}

export async function enrollInCourse(prevState: any, formData: FormData) {
  try {
    const validatedFields = enrollFormSchema.safeParse({
      name: formData.get('name'),
      email: formData.get('email'),
      courseName: formData.get('courseName'),
      amount: Number(formData.get('amount')),
      cardNumber: (formData.get('cardNumber') as string).replace(/\s/g, ''),
      expiryDate: (formData.get('expiryDate') as string).replace(/\s/g, ''),
      cvc: formData.get('cvc'),
    });
    
    if (!validatedFields.success) {
      return {
        message: 'Payment failed. Please check your details.',
        errors: validatedFields.error.flatten().fieldErrors,
      };
    }

    // In a real app, this would interact with a payment gateway (Stripe)
    // and then save the payment details to Firestore.
    console.log('Enrolling in course:', validatedFields.data);
    await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate payment processing

    const paymentDetails = {
      student_name: validatedFields.data.name,
      course_name: validatedFields.data.courseName,
      amount: validatedFields.data.amount,
      payment_status: 'succeeded',
      timestamp: new Date(),
    };
    
    console.log('Saving payment to Firestore:', paymentDetails);

    return { message: `Successfully enrolled in ${validatedFields.data.courseName}! A confirmation has been sent to your email.` };
  } catch (e) {
    return { message: 'An unexpected error occurred during enrollment.' };
  }
}
