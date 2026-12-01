import "express-async-errors";
import express from 'express'
import ChapterRoutes from './routes/ChapterRoutes.js';
import classRoutes from './routes/ClassRoutes.js';
import CompilerRoutes from './routes/CompilerRoutes.js';
import registerRoutes from './routes/RegisterClassRoutes.js';
import userRoutes from './routes/UserRoutes.js';
import cors from 'cors'
import practiceRoutes from './routes/PracticeRoutes.js';
import authRoutes from './routes/auth.js';
import contriRoutes from './routes/ContriRoutes.js';
import forumRoutes from './routes/ForumRoutes.js';
import contributionMessageRoutes from './routes/ContributionMessageRoutes.js';
import messageRoutes from './routes/messagesRoutes.js';
import taskRoutes from './routes/taskRoutes.js';
import dbConnection from './connection/db.js';
const app = express()
const APIRoute='/api';

app.use(express.json());
app.use(express.urlencoded({extended:false}));
app.set("port",process.env.PORT || 3001);
app.options('*', cors());
app.use(cors({
origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
methods: ['GET', 'POST','PUT', 'DELETE', 'OPTIONS'], 
allowedHeaders: ['Content-Type', 'Authorization', 'Accept', 'access-control-allow-origin']
}));
app.get('/api/health', async (req, res) => {
    await dbConnection.query('SELECT 1');
    res.status(200).json({ status: 'ok', database: 'connected' });
});
app.use(APIRoute,userRoutes);
app.use(APIRoute,ChapterRoutes);
app.use(APIRoute,classRoutes);
app.use(APIRoute,registerRoutes);
app.use(APIRoute,CompilerRoutes);
app.use(APIRoute,practiceRoutes);
app.use(APIRoute,authRoutes);
app.use(APIRoute,contributionMessageRoutes)
app.use(APIRoute,contriRoutes);
app.use(APIRoute,forumRoutes);
app.use(APIRoute,messageRoutes);
app.use(APIRoute,taskRoutes);

app.use((error, req, res, next) => {
    console.error('API request failed:', error);
    if (res.headersSent) {
        return next(error);
    }
    res.status(500).json({ error: 'Internal server error' });
});

const port = app.get("port");
try {
    await dbConnection.query('SELECT 1');
    app.listen(port, () => {
        console.log(`Server is running on port: ${port}; database connection is healthy`);
    });
} catch (error) {
    console.error(`Could not connect to MySQL. Check DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASSWORD and DB_ALLOW_PUBLIC_KEY_RETRIEVAL: ${error.message}`);
    await dbConnection.end();
    process.exitCode = 1;
}
