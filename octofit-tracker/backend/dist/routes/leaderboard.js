import { Router } from 'express';
import { User, Team } from '../models/index.js';
const router = Router();
// Get user leaderboard (top users by points)
router.get('/users', async (req, res) => {
    try {
        const limit = parseInt(req.query.limit) || 10;
        const users = await User.find()
            .select('-password')
            .sort({ totalPoints: -1 })
            .limit(limit)
            .populate('team');
        res.json(users);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch user leaderboard' });
    }
});
// Get team leaderboard (top teams by points)
router.get('/teams', async (req, res) => {
    try {
        const limit = parseInt(req.query.limit) || 10;
        const teams = await Team.find()
            .sort({ totalPoints: -1 })
            .limit(limit)
            .populate('captain members');
        res.json(teams);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch team leaderboard' });
    }
});
export default router;
//# sourceMappingURL=leaderboard.js.map