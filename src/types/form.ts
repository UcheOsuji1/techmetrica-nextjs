// to categorize forms into categories such as "demographics", "game1", "game2"
export interface ICategory {
    name: string;
    description?: string; // description of category
}

// custom types for possible response input types
export type ResponseType =
    | 'number-wheel' // number + -
    | 'multiple-choice' // radio button
    | 'check-list' // checkboxes
    | 'number-slider'; // horizontal number slider

export interface IOption {
    value: number | string; // the number value
    label: string; // option text itself
    min?: number; // lower bound for value
    max?: number; // upper bound
}

// abstract type for a question
export interface IQuestion {
    text: string; // the question itself
    type: ResponseType; // what kind of answer(s) it awaits
    options?: IOption[]; // options themselves
    required?: boolean; // required or no, but most likely all are required
}

export interface IForm {
    name: string; // name (won't be displayed nor sent)
    questionCount: number; // how many questions
    description?: string; // explanation of scales, or authors of the form
    category: ICategory; // what kind of form it is
    questions: IQuestion[]; // array of questions
}
