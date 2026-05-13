import express from 'express';
import * as dotenv from 'dotenv';
import repoRoutes from './routes/repo.routes';

dotenv.config();

const app = express();
app.use(express.json());

app.use('/api', repoRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}/api/analyze?owner=...&repo=...`);
});