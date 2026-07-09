import mongoose, { Schema } from 'mongoose';
const workoutSchema = new Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    description: {
        type: String,
        default: '',
    },
    difficulty: {
        type: String,
        required: true,
        enum: ['beginner', 'intermediate', 'advanced'],
    },
    duration: {
        type: Number,
        required: true,
    },
    exercises: [
        {
            type: String,
        },
    ],
    targetPoints: {
        type: Number,
        default: 0,
    },
}, { timestamps: true });
export const Workout = mongoose.model('Workout', workoutSchema);
//# sourceMappingURL=Workout.js.map