import { Router } from 'express';
import { Activity, User } from '../models/index.js';
const router = Router();
// Get all activities
router.get('/', async (req, res) => {
    try {
        const activities = await Activity.find().populate('user');
        res.json(activities);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch activities' });
    }
});
// Get activities by user
router.get('/user/:userId', async (req, res) => {
    try {
        const activities = await Activity.find({ user: req.params.userId }).populate('user');
        res.json(activities);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch user activities' });
    }
});
// Get activity by ID
router.get('/:id', async (req, res) => {
    try {
        const activity = await Activity.findById(req.params.id).populate('user');
        if (!activity) {
            res.status(404).json({ error: 'Activity not found' });
            return;
        }
        res.json(activity);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch activity' });
    }
});
// Create activity
router.post('/', async (req, res) => {
    try {
        const { user, type, duration, distance, calories, points, description, date } = req.body;
        const activity = new Activity({
            user,
            type,
            duration,
            distance,
            calories,
            points,
            description,
            date,
        });
        await activity.save();
        await activity.populate('user');
        // Update user total points
        await User.findByIdAndUpdate(user, { $inc: { totalPoints: points } });
        res.status(201).json(activity);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to create activity' });
    }
});
// Update activity
router.put('/:id', async (req, res) => {
    try {
        const { type, duration, distance, calories, points, description, date } = req.body;
        const activity = await Activity.findByIdAndUpdate(req.params.id, { type, duration, distance, calories, points, description, date }, { new: true }).populate('user');
        if (!activity) {
            res.status(404).json({ error: 'Activity not found' });
            return;
        }
        res.json(activity);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to update activity' });
    }
});
// Delete activity
router.delete('/:id', async (req, res) => {
    try {
        const activity = await Activity.findByIdAndDelete(req.params.id);
        if (!activity) {
            res.status(404).json({ error: 'Activity not found' });
            return;
        }
        // Decrement user total points
        await User.findByIdAndUpdate(activity.user, { $inc: { totalPoints: -activity.points } });
        res.json({ message: 'Activity deleted successfully' });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to delete activity' });
    }
});
export default router;
//# sourceMappingURL=activities.js.map