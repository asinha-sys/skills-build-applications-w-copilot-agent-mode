import mongoose, { Schema } from 'mongoose';
const activitySchema = new Schema({
    user: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    type: {
        type: String,
        required: true,
        enum: ['running', 'cycling', 'swimming', 'walking', 'gym'],
    },
    duration: {
        type: Number,
        required: true,
    },
    distance: {
        type: Number,
        default: 0,
    },
    calories: {
        type: Number,
        default: 0,
    },
    points: {
        type: Number,
        default: 0,
    },
    description: {
        type: String,
        default: '',
    },
    date: {
        type: Date,
        default: Date.now,
    },
}, { timestamps: true });
export const Activity = mongoose.model('Activity', activitySchema);
//# sourceMappingURL=Activity.js.map