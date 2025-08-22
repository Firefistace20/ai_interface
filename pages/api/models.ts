import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  res.status(200).json(['GPT-4', 'GPT-3.5', 'Custom']);
}