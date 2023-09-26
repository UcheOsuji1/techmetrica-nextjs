type Answer = number | string | Array<number | string>;

export interface QuestionResponse {
    questionId: string;
    answer: Answer; // The answer to a question could be a single value or an array of values (in case of check-list)
}

export interface FormResponse {
    formId: string; // The id of the form this response corresponds to
    userId: string; // The id of the user who filled out the form
    responses: QuestionResponse[]; // An array of answers to each question in the form
}
