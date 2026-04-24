import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './config/swagger';
import { errorHandler } from './middleware/error.middleware';
import userRouter from './modules/users/user.router';
import orgRouter from './modules/organizations/organization.router';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Documentation
console.log(`[Swagger] Scanning files for annotations...`);
console.log(`[Swagger] Paths detected: ${Object.keys((swaggerSpec as any).paths || {}).length}`);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, { explorer: true }));

// Routes
app.use('/api/users', userRouter);
app.use('/api/organizations', orgRouter);

// Basic Health Check
app.get('/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Error Handling
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`🚀 Swagger UI running on http://localhost:${PORT}/api-docs`);
});
