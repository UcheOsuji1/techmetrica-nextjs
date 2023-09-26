/* import mongoose, { Document, Schema } from 'mongoose';
import { FormResponse, QuestionResponse } from '../types/response';

interface IQuestionResponse extends Document, QuestionResponse {}

interface IFormResponse extends Document, FormResponse {
    responses: IQuestionResponse[];
}

const QuestionResponseSchema: Schema<IQuestionResponse> =
    new Schema<IQuestionResponse>(
        {
            questionId: { type: String, required: true },
            answer: Schema.Types.Mixed,
        },
        { _id: false },
    );

const FormResponseSchema: Schema<IFormResponse> = new Schema<IFormResponse>(
    {
        formId: { type: String, required: true },
        userId: { type: String, required: true },
        responses: { type: [QuestionResponseSchema], required: true },
    },
    { timestamps: true },
);

const FormResponse = mongoose.model<IFormResponse>(
    'FormResponse',
    FormResponseSchema,
);

export default FormResponse;
 */
