import { handleInquiry } from '../email/inquiry.mjs';

// Vercel runs this at /api/inquiry.
export const POST = handleInquiry;
