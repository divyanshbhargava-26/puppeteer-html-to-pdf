import { Request, Response } from 'express';
import fs from 'fs/promises';
import path from 'path';

import { generatePdf } from '../services/pdf.service';

export const generatePdfController = async (
  req: Request,
  res: Response
) => {
  try {
    const htmlPath = path.join(
      process.cwd(),
      'src/templates/newsletter.html'
    );

    const html = await fs.readFile(htmlPath, 'utf8');

    const htmlSizeKb =
      Buffer.byteLength(html, 'utf8') / 1024;

    const result = await generatePdf(html);

    console.log({
      htmlSizeKb: Number(htmlSizeKb.toFixed(2)),
      ...result.metrics
    });

    res.setHeader('Content-Type', 'application/pdf');

    res.setHeader(
      'X-Metrics',
      JSON.stringify({
        htmlSizeKb: Number(htmlSizeKb.toFixed(2)),
        ...result.metrics
      })
    );

    return res.send(result.buffer);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: 'Failed to generate PDF'
    });
  }
};
