import express from 'express';
import mongoose from 'mongoose';
import usersRouter from './routes/users.js';
import teamsRouter from './routes/teams.js';
import activitiesRouter from './routes/activities.js';
import workoutsRouter from './routes/workouts.js';
import leaderboardRouter from './routes/leaderboard.js';
const app = express();
const port = process.env.PORT || 8000;
const codespaceName = process.env.CODESPACE_NAME;
const baseUrl = codespaceName
    ? `https://${codespaceName}-8000.app.github.dev`
    : `http://localhost:${port}`;
// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// CORS middleware (basic implementation)
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    if (req.method === 'OPTIONS') {
        res.sendStatus(200);
    }
    else {
        next();
    }
});
// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'OctoFit Tracker API is running', baseUrl });
});
// API Routes
app.use('/api/users', usersRouter);
app.use('/api/teams', teamsRouter);
app.use('/api/activities', activitiesRouter);
app.use('/api/workouts', workoutsRouter);
app.use('/api/leaderboard', leaderboardRouter);
// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});
// Error handler
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
});
// Connect to MongoDB and start server
async function startServer() {
    try {
        const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';
        await mongoose.connect(mongoUri);
        console.log('✅ Connected to octofit_db');
        app.listen(port, () => {
            console.log(`🚀 OctoFit Tracker API server running on ${baseUrl}`);
            console.log(`📊 Database: ${mongoUri}`);
            console.log(`📋 API Documentation:`);
            console.log(`   - Users: GET/POST ${baseUrl}/api/users`);
            console.log(`   - Teams: GET/POST ${baseUrl}/api/teams`);
            console.log(`   - Activities: GET/POST ${baseUrl}/api/activities`);
            console.log(`   - Workouts: GET/POST ${baseUrl}/api/workouts`);
            console.log(`   - Leaderboard: GET ${baseUrl}/api/leaderboard/users | /teams`);
        });
    }
    catch (error) {
        console.error('❌ Failed to start server:', error);
        process.exit(1);
    }
}
startServer();
export default app;
//# sourceMappingURL=index.js.map