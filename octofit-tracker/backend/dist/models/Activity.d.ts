import mongoose, { Document } from 'mongoose';
export interface IActivity extends Document {
    user: mongoose.Types.ObjectId;
    type: string;
    duration: number;
    distance: number;
    calories: number;
    points: number;
    description: string;
    date: Date;
    createdAt: Date;
    updatedAt: Date;
}
export declare const Activity: mongoose.Model<IActivity, {}, {}, {}, mongoose.Document<unknown, {}, IActivity, {}, {}> & IActivity & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Activity.d.ts.map