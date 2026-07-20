import express, { type Request, type Response } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Tailor APIs
app.post('/tailor/export-pdf', (req: Request, res: Response) => {
  res.json({ message: 'Exported PDF' });
});

// Application APIs
app.post('/applications/:jobId/prepare', (req: Request, res: Response) => {
  res.json({ message: `Prepared application for job ${req.params.jobId}` });
});
app.post('/applications/:jobId/start', (req: Request, res: Response) => {
  res.json({ message: `Started application for job ${req.params.jobId}` });
});
app.post('/applications/:caseId/retry', (req: Request, res: Response) => {
  res.json({ message: `Retried application case ${req.params.caseId}` });
});
app.post('/applications/:caseId/manual-complete', (req: Request, res: Response) => {
  res.json({ message: `Manual complete for application case ${req.params.caseId}` });
});
app.get('/applications/:caseId', (req: Request, res: Response) => {
  res.json({ message: `Got application case ${req.params.caseId}` });
});

// Admin APIs
app.get('/admin/connectors', (req: Request, res: Response) => {
  res.json({ message: 'Got connectors' });
});
app.patch('/admin/connectors/:id', (req: Request, res: Response) => {
  res.json({ message: `Patched connector ${req.params.id}` });
});
app.get('/admin/audit-logs', (req: Request, res: Response) => {
  res.json({ message: 'Got audit logs' });
});
app.get('/admin/failure-metrics', (req: Request, res: Response) => {
  res.json({ message: 'Got failure metrics' });
});

app.get('/health', (req: Request, res: Response) => {
  res.status(200).send('OK');
});

app.listen(port, () => {
  console.log(`API Gateway is running on port ${port}`);
});
