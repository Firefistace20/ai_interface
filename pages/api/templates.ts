import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  res.status(200).json([
    { name: 'Template 1', prompt: 'Hello world' },
    { name: 'Template 2', prompt: 'Explain the benefits of AI' }
  ]);
}