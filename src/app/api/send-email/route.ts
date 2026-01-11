import type { NextApiRequest, NextApiResponse } from 'next';
import emailjs from '@emailjs/browser';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  const { name, email, message, subject } = req.body;

  // Validate request body
  if (!name || !email || !message || !subject) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  const SERVICE_ID = process.env.EMAILJS_SERVICE_ID;
  const TEMPLATE_ID = process.env.EMAILJS_TEMPLATE_ID;
  const PUBLIC_KEY = process.env.EMAILJS_PUBLIC_KEY;

  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
    console.error('EmailJS environment variables not set');
    return res.status(500).json({ message: 'Server configuration error' });
  }

  const templateParams = {
    name,
    email,
    message,
    subject,
  };

  try {
    // @ts-ignore
    await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
    res.status(200).json({ message: 'Email sent successfully' });
  } catch (error) {
    console.error('FAILED...', error);
    res.status(500).json({ message: 'Failed to send email' });
  }
}
