import { z } from 'zod';
import { donationPurposes } from './site';

const purposes = donationPurposes.map((p) => p.value);
export const donationSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.email().max(254),
  phone: z.string().max(30).optional(),
  amount: z.number().int().min(100).max(100000000),
  frequency: z.literal('one-time').default('one-time'),
  purpose: z.string().refine((v) => purposes.includes(v)),
  acceptTerms: z.literal('yes'),
});
