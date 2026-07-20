import express from 'express';

const app = express();
const port = process.env.PORT || 3002;

app.use(express.json());

app.post('/jobs/:jobId/start', (req, res) => {
  res.json({ message: `Started job application ${req.params.jobId} from application-engine` });
});

app.listen(port, () => {
  console.log(`Application Engine Service running on port ${port}`);
});
