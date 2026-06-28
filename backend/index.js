import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Testing route
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    message: 'Aheadly AI Backend Engine is firing on all cylinders! 🚀' 
  });
});

app.listen(PORT, () => {
  console.log(`⚡ [server]: Server is actively running at http://localhost:${PORT}`);
});