/* import mongoose, { Schema, Document } from 'mongoose';
import { IForm } from '../types/form';

export interface IFormModel extends Document, IForm {}

const OptionSchema: Schema = new Schema({
    id: { type: String, required: true },
    value: { type: Schema.Types.Mixed, required: true },
    label: { type: String, required: true },
    min: Number,
    max: Number,
});

const QuestionSchema: Schema = new Schema({
    id: { type: String, required: true },
    text: { type: String, required: true },
    type: { type: String, required: true },
    options: { type: [OptionSchema], required: true },
    required: Boolean,
});

const CategorySchema: Schema = new Schema({
    id: { type: String, required: true },
    name: { type: String, required: true },
    description: String,
});

const FormSchema: Schema<IForm> = new Schema(
    {
        name: {
            type: String,
            required: true,
        },
        questionCount: {
            type: Number,
            required: true,
        },
        description: String,
        category: { type: CategorySchema, required: true },
        questions: { type: [QuestionSchema], required: true },
    },
    { timestamps: true },
);

const FormModel = mongoose.model<IFormModel>('Form', FormSchema);

export default FormModel;
 */
