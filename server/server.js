import * as Sentry from "@sentry/node";
import './config/instrument.js';
import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectDB from './config/db.js';
import { clerkWebhooks } from "./controllers/webhooks.js";
import companyRoutes from './routes/companyRoutes.js'
import connectCloudinary from "./config/cloudinary.js";
import jobRoutes from './routes/jobRoutes.js';
import userRoutes from './routes/userRoutes.js';
import { clerkMiddleware } from "@clerk/express";

//Intialize express app
const app = express();

//Connect to MongoDB database
await connectDB();
await connectCloudinary();

//Middlewares
app.use(cors());
app.use(express.json());
app.use(clerkMiddleware());

//Routes
app.get('/', (req, res) => {
    res.send('API is working');
});

// Debug route to see what's in the request
app.get('/api/debug-auth', (req, res) => {
    console.log('req.auth:', req.auth);
    console.log('Authorization header:', req.headers.authorization);
    res.json({
        auth: req.auth,
        authHeader: req.headers.authorization ? 'Present' : 'Missing'
    });
});

app.get("/debug-sentry", function mainHandler(req, res) {
  throw new Error("My first Sentry error!");
});
app.post('/webhooks',clerkWebhooks);
app.use('/api/company',companyRoutes);
app.use('/api/jobs',jobRoutes);
app.use('/api/users',userRoutes);

//Port
const PORT = process.env.PORT || 5000;

Sentry.setupExpressErrorHandler(app);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});