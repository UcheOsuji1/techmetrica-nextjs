/* import mongoose, { Schema, Document } from 'mongoose';

export interface IUserModel extends Document {
    guest: boolean;
    age: number;
}

const userSchema: Schema<IUserModel> = new Schema<IUserModel>(
    {
        guest: {
            type: Boolean,
            required: true,
        },
        age: {
            type: Number,
            required: true,
            validate: {
                validator: (value: number) =>
                    Number.isInteger(value) && value >= 18 && value <= 120,
                message: 'Age must be a valid integer between 18 and 120',
            },
        },
    },
    { timestamps: true },
);

const UserModel = mongoose.model<IUserModel>('User', userSchema);

export default UserModel;
 */
