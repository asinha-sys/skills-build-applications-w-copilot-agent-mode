import mongoose from 'mongoose';
import { User, Team, Activity, Workout } from '../models/index.js';
const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';
/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
    try {
        await mongoose.connect(connectionString);
        console.log('✅ Connected to octofit_db');
        // Clear existing data
        console.log('🧹 Clearing existing data...');
        await User.deleteMany({});
        await Team.deleteMany({});
        await Activity.deleteMany({});
        await Workout.deleteMany({});
        // Create sample workouts
        console.log('💪 Creating sample workouts...');
        const workouts = await Workout.insertMany([
            {
                name: 'Morning Run',
                description: 'Easy 5km morning run',
                difficulty: 'beginner',
                duration: 30,
                exercises: ['running'],
                targetPoints: 100,
            },
            {
                name: 'Strength Training',
                description: 'Full body strength training',
                difficulty: 'intermediate',
                duration: 60,
                exercises: ['squats', 'bench press', 'deadlifts', 'rows'],
                targetPoints: 200,
            },
            {
                name: 'HIIT Cardio',
                description: 'High intensity interval training',
                difficulty: 'advanced',
                duration: 45,
                exercises: ['burpees', 'jump squats', 'mountain climbers'],
                targetPoints: 300,
            },
            {
                name: 'Yoga & Stretching',
                description: 'Relaxing yoga and flexibility training',
                difficulty: 'beginner',
                duration: 45,
                exercises: ['yoga', 'stretching', 'breathing'],
                targetPoints: 80,
            },
            {
                name: 'Cycling Adventure',
                description: 'Long distance cycling',
                difficulty: 'intermediate',
                duration: 90,
                exercises: ['cycling'],
                targetPoints: 250,
            },
        ]);
        console.log(`   Created ${workouts.length} workouts`);
        // Create sample users
        console.log('👥 Creating sample users...');
        const users = await User.insertMany([
            {
                username: 'alice_fitness',
                email: 'alice@octofit.com',
                password: 'hashed_password_1',
                profile: {
                    firstName: 'Alice',
                    lastName: 'Johnson',
                    bio: 'Fitness enthusiast and runner',
                    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alice',
                },
                team: null,
                totalPoints: 0,
            },
            {
                username: 'bob_strong',
                email: 'bob@octofit.com',
                password: 'hashed_password_2',
                profile: {
                    firstName: 'Bob',
                    lastName: 'Smith',
                    bio: 'Weight lifter and gym enthusiast',
                    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=bob',
                },
                team: null,
                totalPoints: 0,
            },
            {
                username: 'carol_cyclist',
                email: 'carol@octofit.com',
                password: 'hashed_password_3',
                profile: {
                    firstName: 'Carol',
                    lastName: 'Davis',
                    bio: 'Cycling lover and outdoor adventurer',
                    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=carol',
                },
                team: null,
                totalPoints: 0,
            },
            {
                username: 'david_yogi',
                email: 'david@octofit.com',
                password: 'hashed_password_4',
                profile: {
                    firstName: 'David',
                    lastName: 'Wilson',
                    bio: 'Yoga instructor and wellness coach',
                    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=david',
                },
                team: null,
                totalPoints: 0,
            },
            {
                username: 'emma_runner',
                email: 'emma@octofit.com',
                password: 'hashed_password_5',
                profile: {
                    firstName: 'Emma',
                    lastName: 'Brown',
                    bio: 'Marathon runner and fitness blogger',
                    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=emma',
                },
                team: null,
                totalPoints: 0,
            },
        ]);
        console.log(`   Created ${users.length} users`);
        // Create sample teams
        console.log('🏆 Creating sample teams...');
        const teams = await Team.insertMany([
            {
                name: 'Thunder Squad',
                description: 'Elite fitness team focused on strength and conditioning',
                captain: users[0]._id,
                members: [users[0]._id, users[1]._id],
                totalPoints: 0,
            },
            {
                name: 'Endurance Kings',
                description: 'Team specializing in cardio and long-distance activities',
                captain: users[2]._id,
                members: [users[2]._id, users[4]._id],
                totalPoints: 0,
            },
            {
                name: 'Zen Warriors',
                description: 'Wellness and balance focused team',
                captain: users[3]._id,
                members: [users[3]._id],
                totalPoints: 0,
            },
        ]);
        console.log(`   Created ${teams.length} teams`);
        // Update users with team assignments
        await User.findByIdAndUpdate(users[0]._id, { team: teams[0]._id });
        await User.findByIdAndUpdate(users[1]._id, { team: teams[0]._id });
        await User.findByIdAndUpdate(users[2]._id, { team: teams[1]._id });
        await User.findByIdAndUpdate(users[3]._id, { team: teams[2]._id });
        await User.findByIdAndUpdate(users[4]._id, { team: teams[1]._id });
        // Create sample activities
        console.log('📊 Creating sample activities...');
        const activities = await Activity.insertMany([
            {
                user: users[0]._id,
                type: 'running',
                duration: 30,
                distance: 5,
                calories: 300,
                points: 100,
                description: 'Morning run in the park',
                date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
            },
            {
                user: users[0]._id,
                type: 'gym',
                duration: 60,
                distance: 0,
                calories: 450,
                points: 150,
                description: 'Strength training session',
                date: new Date(Date.now() - 24 * 60 * 60 * 1000),
            },
            {
                user: users[1]._id,
                type: 'gym',
                duration: 90,
                distance: 0,
                calories: 600,
                points: 200,
                description: 'Heavy lifting day',
                date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
            },
            {
                user: users[1]._id,
                type: 'running',
                duration: 20,
                distance: 3,
                calories: 200,
                points: 70,
                description: 'Quick morning run',
                date: new Date(),
            },
            {
                user: users[2]._id,
                type: 'cycling',
                duration: 120,
                distance: 40,
                calories: 800,
                points: 300,
                description: 'Long weekend cycling adventure',
                date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
            },
            {
                user: users[2]._id,
                type: 'cycling',
                duration: 60,
                distance: 20,
                calories: 400,
                points: 150,
                description: 'Evening bike ride',
                date: new Date(Date.now() - 24 * 60 * 60 * 1000),
            },
            {
                user: users[3]._id,
                type: 'walking',
                duration: 45,
                distance: 3,
                calories: 200,
                points: 80,
                description: 'Mindful morning walk',
                date: new Date(),
            },
            {
                user: users[4]._id,
                type: 'running',
                duration: 60,
                distance: 10,
                calories: 600,
                points: 200,
                description: '10km run - steady pace',
                date: new Date(Date.now() - 24 * 60 * 60 * 1000),
            },
        ]);
        console.log(`   Created ${activities.length} activities`);
        // Calculate and update user points
        console.log('🎯 Calculating user points...');
        for (const user of users) {
            const userActivities = await Activity.find({ user: user._id });
            const totalPoints = userActivities.reduce((sum, activity) => sum + activity.points, 0);
            await User.findByIdAndUpdate(user._id, { totalPoints });
        }
        // Calculate and update team points
        console.log('🏅 Calculating team points...');
        for (const team of teams) {
            const teamActivities = await Activity.find({ user: { $in: team.members } });
            const totalPoints = teamActivities.reduce((sum, activity) => sum + activity.points, 0);
            await Team.findByIdAndUpdate(team._id, { totalPoints });
        }
        console.log('✨ Database seeding complete!');
        console.log(`
📈 Summary:
   - ${users.length} users created
   - ${teams.length} teams created
   - ${activities.length} activities created
   - ${workouts.length} workouts created
    `);
        await mongoose.disconnect();
    }
    catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
}
seedDatabase();
//# sourceMappingURL=seed.js.map