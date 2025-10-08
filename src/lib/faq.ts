export type FaqItem = {
  question: string;
  answer: string;
};

export const faqItems: FaqItem[] = [
  {
    question: 'What is the best age for my child to start coding?',
    answer:
      'Most children can start learning the basics of coding as early as 7 years old using block-based platforms. We recommend our text-based courses for children aged 10 and up who have basic typing skills.',
  },
  {
    question: 'Are the classes live or pre-recorded?',
    answer:
      'All our courses feature live online classes with experienced instructors. We believe in interactive learning and real-time feedback to provide the best educational experience for your child.',
  },
  {
    question: 'What technology or software do we need?',
    answer:
      'All you need is a computer or laptop with a stable internet connection, a modern web browser (like Chrome or Firefox), and a microphone. All coding is done in a browser-based environment, so no special software installation is required.',
  },
  {
    question: 'How are your instructors qualified?',
    answer:
      'Our instructors are a mix of professional software developers and certified educators who are passionate about teaching. They undergo a rigorous vetting process and are trained in our curriculum and teaching methodology.',
  },
  {
    question: 'Do you offer any discounts or financial aid?',
    answer:
      'Yes, we offer sibling discounts and have a scholarship program for families in need. Please visit our Pricing page for more details or contact our admissions team to learn more about financial aid options.',
  },
  {
    question: 'What if my child misses a class?',
    answer:
      'We understand that things come up. All our live sessions are recorded and made available to students, so your child can catch up on any missed material at their convenience. We also offer weekly office hours for extra help.',
  },
];
