import { Router } from 'express';
import { Workout } from '../models/index.js';
const router = Router();
// Get all workouts
router.get('/', async (req, res) => {
    try {
        const workouts = await Workout.find();
        res.json(workouts);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch workouts' });
    }
});
// Get workout by ID
router.get('/:id', async (req, res) => {
    try {
        const workout = await Workout.findById(req.params.id);
        if (!workout) {
            res.status(404).json({ error: 'Workout not found' });
            return;
        }
        res.json(workout);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch workout' });
    }
});
// Create workout
router.post('/', async (req, res) => {
    try {
        const { name, description, difficulty, duration, exercises, targetPoints } = req.body;
        const existingWorkout = await Workout.findOne({ name });
        if (existingWorkout) {
            res.status(400).json({ error: 'Workout name already exists' });
            return;
        }
        const workout = new Workout({
            name,
            description,
            difficulty,
            duration,
            exercises,
            targetPoints,
        });
        await workout.save();
        res.status(201).json(workout);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to create workout' });
    }
});
// Update workout
router.put('/:id', async (req, res) => {
    try {
        const { name, description, difficulty, duration, exercises, targetPoints } = req.body;
        const workout = await Workout.findByIdAndUpdate(req.params.id, { name, description, difficulty, duration, exercises, targetPoints }, { new: true });
        if (!workout) {
            res.status(404).json({ error: 'Workout not found' });
            return;
        }
        res.json(workout);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to update workout' });
    }
});
// Delete workout
router.delete('/:id', async (req, res) => {
    try {
        const workout = await Workout.findByIdAndDelete(req.params.id);
        if (!workout) {
            res.status(404).json({ error: 'Workout not found' });
            return;
        }
        res.json({ message: 'Workout deleted successfully' });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to delete workout' });
    }
});
export default router;
//# sourceMappingURL=workouts.js.map