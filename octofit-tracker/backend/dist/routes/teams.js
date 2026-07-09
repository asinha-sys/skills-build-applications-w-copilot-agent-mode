import { Router } from 'express';
import { Team, User } from '../models/index.js';
const router = Router();
// Get all teams
router.get('/', async (req, res) => {
    try {
        const teams = await Team.find().populate('captain members');
        res.json(teams);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch teams' });
    }
});
// Get team by ID
router.get('/:id', async (req, res) => {
    try {
        const team = await Team.findById(req.params.id).populate('captain members');
        if (!team) {
            res.status(404).json({ error: 'Team not found' });
            return;
        }
        res.json(team);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch team' });
    }
});
// Create team
router.post('/', async (req, res) => {
    try {
        const { name, description, captain } = req.body;
        const existingTeam = await Team.findOne({ name });
        if (existingTeam) {
            res.status(400).json({ error: 'Team name already exists' });
            return;
        }
        const team = new Team({
            name,
            description,
            captain,
            members: [captain],
        });
        await team.save();
        await team.populate('captain members');
        res.status(201).json(team);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to create team' });
    }
});
// Update team
router.put('/:id', async (req, res) => {
    try {
        const { name, description, totalPoints } = req.body;
        const team = await Team.findByIdAndUpdate(req.params.id, { name, description, totalPoints }, { new: true }).populate('captain members');
        if (!team) {
            res.status(404).json({ error: 'Team not found' });
            return;
        }
        res.json(team);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to update team' });
    }
});
// Add member to team
router.post('/:id/members', async (req, res) => {
    try {
        const { userId } = req.body;
        const team = await Team.findByIdAndUpdate(req.params.id, { $addToSet: { members: userId } }, { new: true }).populate('captain members');
        if (!team) {
            res.status(404).json({ error: 'Team not found' });
            return;
        }
        await User.findByIdAndUpdate(userId, { team: req.params.id });
        res.json(team);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to add member' });
    }
});
// Delete team
router.delete('/:id', async (req, res) => {
    try {
        const team = await Team.findByIdAndDelete(req.params.id);
        if (!team) {
            res.status(404).json({ error: 'Team not found' });
            return;
        }
        res.json({ message: 'Team deleted successfully' });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to delete team' });
    }
});
export default router;
//# sourceMappingURL=teams.js.map