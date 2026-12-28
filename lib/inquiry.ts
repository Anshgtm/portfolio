import { z } from 'zod';

export const inquiryFields = z.object({
  name: z.string().trim().min(2, 'Enter your name.').max(100),
  email: z.string().trim().max(254).pipe(z.email('Enter a valid email address.')),
  message: z.string().trim().min(10, 'Tell us a little more about your project.').max(5000),
  website: z.string().max(300),
});

export const inquiryRequest = inquiryFields.extend({ requestId: z.uuid() });
export type InquiryFields = z.infer<typeof inquiryFields>;
