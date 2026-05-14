import puppeteer, { Browser } from 'puppeteer';

let browser: Browser | null = null;

const getBrowser = async () => {
  if (!browser) {
    browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    console.log('Puppeteer browser launched');
  }

  return browser;
};

export const generatePdf = async (html: string) => {
  const browser = await getBrowser();

  const page = await browser.newPage();

  const start = performance.now();
  await page.setContent(html, {
    waitUntil: 'networkidle0'
  });

  const renderDone = performance.now();

  const pdfBuffer = await page.pdf({
    format: 'A4',
    printBackground: true
  });

  const pdfDone = performance.now();

  await page.close();

  return {
    buffer: Buffer.from(pdfBuffer),
    metrics: {
      renderTimeMs: Math.round(renderDone - start),
      pdfTimeMs: Math.round(pdfDone - renderDone),
      totalTimeMs: Math.round(pdfDone - start)
    }
  };
};
