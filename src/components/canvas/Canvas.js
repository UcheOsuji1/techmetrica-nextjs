import './Canvas.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import apiClient from '../../../src/services/apiClient';
import { Button } from '@mui/material';
import userApiClient from '../../services/userApiClient';

export default function Canvas({ form }) {
  const initialFormData = {
    questionnaire: '',
    responses: [],
  };

  const navigate = useNavigate();
  const [formData, setFormData] = useState(initialFormData);

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log('formData');
    console.log(JSON.stringify(formData, null, 1));
    //console.log("formResponse")
    //console.log("Submitting form data:", formResponse);

    const newFormData = formData
    newFormData.token = localStorage.getItem("token")
    console.log(newFormData)

    const { data, error } = userApiClient.storeResponse(newFormData);
    
    navigate('/')
    if (data) {
      formData.hasTaken = true;
    }
    if (error) {
      console.error(error);
    }

    setFormData(initialFormData); //want to reset form after submitting --> doesnt work
  };

  const handleQuestionAnswer = (question, e) => {
    const questionNumber = question.number; //each question number
    const answer = e.target.value;
    const existingResponseIndex = formData.responses.findIndex(
      (response) => response.questionNumber === questionNumber
    );

    if (existingResponseIndex !== -1) {
      // Question already has a response, update the existing response
      setFormData((prevFormData) => ({
        ...prevFormData,
        questionnaire: form.id,
        responses: prevFormData.responses.map((response, index) =>
          index === existingResponseIndex ? { ...response, answer } : response
        ),
      }));
    } else {
      // Question does not have a response yet, add a new response to the array
      setFormData((prevFormData) => ({
        ...prevFormData,
        questionnaire: form.id,
        responses: [...prevFormData.responses, { questionNumber, answer }],
      }));
    }
  };

  return (
    <form className="Form-Container">
      <h1 className="Form-Name">{form.name}</h1>
      {form.question.map((question, index) => (
        <div className="Question-Container" key={index}>
          <label htmlFor={question._id}>{question.prompt}</label>
          {renderFormField(question, handleQuestionAnswer)}
        </div>
      ))}
      <Button variant="contained" type="submit" onClick={handleSubmit}>
        Submit
      </Button>
    </form>
  );
}

// renderFormField function remains the same

const renderFormField = (question, handleQuestionAnswer) => {
  switch (question.type) {
    case 'Number Wheel':
      return <input type="number" id={question._id} name={question._id} />;
    case 'Radio Button':
      return (
        <div>
          {question.answers.map((answer, index) => (
            <label className="label-answer" key={index}>
              <input
                className="RadioButton-Input"
                type="radio"
                id={`${question._id}-${index}`}
                name={question._id}
                value={answer}
                onChange={(e) => handleQuestionAnswer(question, e)}
              />
              {answer}
            </label>
          ))}
        </div>
      );
    case 'Checkbox':
      return (
        <div>
          {question.answers.map((answer, index) => (
            <label key={index}>
              <input
                type="checkbox"
                id={`${question._id}-${index}`}
                name={question._id}
                value={answer}
                onChange={(e) => handleQuestionAnswer(question, e)}
              />
              {answer}
            </label>
          ))}
        </div>
      );
    case 'Dropdown':
      return (
        <select
          onChange={(e) => handleQuestionAnswer(question, e)}
          id={question._id}
          name={question._id}
        >
          {question.answers.map((answer, index) => (
            <option key={index} value={answer}>
              {answer}
            </option>
          ))}
        </select>
      );
    case 'Textfield':
      return (
        <input
          type="text"
          id={question._id}
          name={question._id}
          onChange={(e) => handleQuestionAnswer(question, e)}
        />
      );
    case 'Rating Scale':
      return (
        <input
          type="range"
          id={question._id}
          name={question._id}
          min={question.answers.min}
          max={question.answers.max}
          step={question.answers.step}
        />
      );
    case 'Date Picker':
      return <input type="date" id={question._id} name={question._id} />;

    // Add more cases for different question types as needed

    default:
      return null;
  }
};
