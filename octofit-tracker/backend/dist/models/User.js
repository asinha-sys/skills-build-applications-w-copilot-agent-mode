import mongoose, { Schema } from 'mongoose';
const userSchema = new Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    password: {
        type: String,
        required: true,
    },
    profile: {
        firstName: String,
        lastName: String,
        bio: String,
        avatar: String,
    },
    team: {
        type: Schema.Types.ObjectId,
        ref: 'Team',
        default: null,
    },
    totalPoints: {
        type: Number,
        default: 0,
    },
}, { timestamps: true });
export const User = mongoose.model('User', userSchema);
//# sourceMappingURL=User.js.map