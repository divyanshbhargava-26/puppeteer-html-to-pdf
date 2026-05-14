import express from 'express';
import pdfRoutes from './routes/pdf.routes';

const app = express();

app.use(express.json({
  limit: '20mb'
}));

app.use('/pdf', pdfRoutes);

export default app;
