import express from 'express';

const app = express();
const port = process.env.PORT || 3003;

app.use(express.json());

app.post('/tailor', (req, res) => {
  res.json({ message: 'Tailored resume from resume-tailor-service' });
});

app.listen(port, () => {
  console.log(`Resume Tailor Service running on port ${port}`);
});
