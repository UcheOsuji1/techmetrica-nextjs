'use client';

import { useState } from 'react';
import './styles.css';

interface SurveyFormData {
  political_attitudes: string;
  political_party: string;
  subscribed: boolean;
  strong_democrate: boolean;
  closer_party_affiliation: string;
  age: string;
  ethnicity: string;
  gender: string;
  ladder: string;
}

const POLITICAL_PARTIES = [
  'Republican',
  'Democrat',
  'Independent',
  'Other Party',
  'Not sure',
];
const PARTY_AFFILIATIONS = [
  'Closer to the Republican Party',
  'Closer to the Democrat Party',
  "Don't know",
];
const ETHNICITIES = [
  'Hispanic or Latino',
  'Black or African American',
  'White',
  'Asian',
  'American Indian or Alaska Native',
  'Native Hawaiian or Pacific Islander',
  'Other',
];
const GENDERS = [
  'Male',
  'Female',
  'Non-binary',
  'Other',
  'Prefer not to Answer',
];

export default function AddUserPage() {
  const [message, setMessage] = useState('');
  const [formData, setFormData] = useState({
    // User data
    email: '',
    username: '',
    firstName: '',
    lastName: '',
    age: '',
    race: '',
    sex: '',
    country: '',
    state: '',
    city: '',
    // Survey data
    survey: {
      political_attitudes: '4',
      political_party: '',
      subscribed: false,
      strong_democrate: false,
      closer_party_affiliation: '',
      ethnicity: '',
      gender: '',
      ladder: '5',
    } as SurveyFormData,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    if (name.startsWith('survey.')) {
      const surveyField = name.split('.')[1];
      setFormData((prev) => ({
        ...prev,
        survey: {
          ...prev.survey,
          [surveyField]: value,
        },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    if (name.startsWith('survey.')) {
      const surveyField = name.split('.')[1];
      setFormData((prev) => ({
        ...prev,
        survey: {
          ...prev.survey,
          [surveyField]: checked,
        },
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const res = await fetch('/api/user', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      setMessage('User and survey data added successfully!');
      // Reset form
      setFormData({
        email: '',
        username: '',
        firstName: '',
        lastName: '',
        age: '',
        race: '',
        sex: '',
        country: '',
        state: '',
        city: '',
        survey: {
          political_attitudes: '4',
          political_party: '',
          subscribed: false,
          strong_democrate: false,
          closer_party_affiliation: '',
          ethnicity: '',
          gender: '',
          ladder: '5',
        },
      });
    } else {
      setMessage('Failed to add user and survey data.');
    }
  };

  return (

    <div className="container">
      <h2>Add User</h2>
      <form onSubmit={handleSubmit}>
        {[
          { name: 'email', type: 'email', required: true },
          { name: 'username', type: 'text', required: true },
          { name: 'firstName', type: 'text' },
          { name: 'lastName', type: 'text' },
          { name: 'age', type: 'number' },
          { name: 'race', type: 'text' },
          { name: 'sex', type: 'text' },
          { name: 'country', type: 'text' },
          { name: 'state', type: 'text' },
          { name: 'city', type: 'text' },
        ].map((field) => (
          <div key={field.name}>
            <label>
              {field.name.charAt(0).toUpperCase() + field.name.slice(1)}:

            </label>
          </div>

          <div className="mb-4">
            <label>Ladder Position (1-10):</label>
            <input
              type="range"
              name="survey.ladder"
              min="1"
              max="10"
              value={formData.survey.ladder}
              onChange={handleChange}
              required={field.required}

            />
            <span>{formData.survey.ladder}</span>
          </div>
        ))}
        <button type="submit">Add User</button>

      </form>
      {message && <p className="mt-4 text-center">{message}</p>}
    </div>
  );
}
