'use client';

import React, { useState } from 'react';
import {
  incomeLevels,
  educationLevels,
  employmentStatuses,
  employmentSectors,
  housingStatuses,
  sexes,
  genders,
  ethnicities,
  Sex,
  Gender,
  Ethnicity,
  IncomeLevel,
  EducationLevel,
  EmploymentStatus,
  EmploymentSector,
  HousingStatus,
} from './SurveyTypes';

const SurveyPage: React.FC = () => {
  const [servedInMilitary, setServedInMilitary] = useState<boolean>(false);
  const [income, setIncome] = useState<IncomeLevel | ''>('');
  const [education, setEducation] = useState<EducationLevel | ''>('');
  const [employmentStatus, setEmploymentStatus] = useState<
    EmploymentStatus | ''
  >('');
  const [employmentSector, setEmploymentSector] = useState<
    EmploymentSector | ''
  >('');
  const [housing, setHousing] = useState<HousingStatus | ''>('');
  const [sex, setSex] = useState<Sex | ''>('');
  const [gender, setGender] = useState<Gender | ''>('');
  const [age, setAge] = useState<number | ''>('');
  const [ethnicity, setEthnicity] = useState<Ethnicity | ''>('');
  const [children, setChildren] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [message, setMessage] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage('');

    try {
      const surveyData = {
        sex,
        gender,
        age,
        ethnicity,
        children,
        served_in_military: servedInMilitary,
        income_level: income,
        education_level: education,
        employment_status: employmentStatus,
        employment_sector: employmentSector,
        housing_status: housing,
      };

      console.log('Submitting survey data:', surveyData);

      const response = await fetch('/api/survey', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(surveyData),
      });

      if (!response.ok) {
        throw new Error('Failed to submit survey');
      }

      setMessage('Survey submitted successfully!');
      // Reset form
      setSex('');
      setGender('');
      setAge('');
      setEthnicity('');
      setChildren(false);
      setServedInMilitary(false);
      setIncome('');
      setEducation('');
      setEmploymentStatus('');
      setEmploymentSector('');
      setHousing('');
    } catch (error) {
      console.error('Error submitting survey:', error);
      setMessage('Failed to submit survey. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-6 text-center">
        Demographic Survey
      </h1>

      {message && (
        <div
          className={`p-4 mb-6 rounded ${
            message.includes('successfully')
              ? 'bg-green-100 text-green-800'
              : 'bg-red-100 text-red-800'
          }`}
        >
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">Sex:</label>
            <select
              value={sex}
              onChange={(e) => setSex(e.target.value as Sex)}
              className="w-full p-2 border rounded"
              required
            >
              <option value="">Select sex</option>
              {sexes.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Gender:</label>
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value as Gender)}
              className="w-full p-2 border rounded"
              required
            >
              <option value="">Select gender</option>
              {genders.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Age:</label>
            <input
              type="number"
              value={age}
              onChange={(e) =>
                setAge(e.target.value ? Number(e.target.value) : '')
              }
              className="w-full p-2 border rounded"
              min="18"
              max="120"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Ethnicity:</label>
            <select
              value={ethnicity}
              onChange={(e) => setEthnicity(e.target.value as Ethnicity)}
              className="w-full p-2 border rounded"
              required
            >
              <option value="">Select ethnicity</option>
              {ethnicities.map((eth) => (
                <option key={eth} value={eth}>
                  {eth}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-center">
            <input
              type="checkbox"
              id="children"
              checked={children}
              onChange={(e) => setChildren(e.target.checked)}
              className="mr-2"
            />
            <label htmlFor="children" className="text-sm font-medium">
              Have Children
            </label>
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="military"
              checked={servedInMilitary}
              onChange={(e) => setServedInMilitary(e.target.checked)}
              className="mr-2"
            />
            <label htmlFor="military" className="text-sm font-medium">
              Served in Military
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">
              Income Level:
            </label>
            <select
              value={income}
              onChange={(e) => setIncome(e.target.value as IncomeLevel)}
              className="w-full p-2 border rounded"
              required
            >
              <option value="">Select income level</option>
              {incomeLevels.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Education Level:
            </label>
            <select
              value={education}
              onChange={(e) => setEducation(e.target.value as EducationLevel)}
              className="w-full p-2 border rounded"
              required
            >
              <option value="">Select education level</option>
              {educationLevels.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">
              Employment Status:
            </label>
            <select
              value={employmentStatus}
              onChange={(e) =>
                setEmploymentStatus(e.target.value as EmploymentStatus)
              }
              className="w-full p-2 border rounded"
              required
            >
              <option value="">Select employment status</option>
              {employmentStatuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Employment Sector:
            </label>
            <select
              value={employmentSector}
              onChange={(e) =>
                setEmploymentSector(e.target.value as EmploymentSector)
              }
              className="w-full p-2 border rounded"
              required={
                employmentStatus !== 'Unemployed' && employmentStatus !== ''
              }
              disabled={employmentStatus === 'Unemployed'}
            >
              <option value="">Select employment sector</option>
              {employmentSectors.map((sector) => (
                <option key={sector} value={sector}>
                  {sector}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            Housing Status:
          </label>
          <select
            value={housing}
            onChange={(e) => setHousing(e.target.value as HousingStatus)}
            className="w-full p-2 border rounded"
            required
          >
            <option value="">Select housing status</option>
            {housingStatuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <div className="flex justify-center">
          <button
            type="submit"
            className={`px-6 py-2 rounded font-medium ${
              submitting
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
            disabled={submitting}
          >
            {submitting ? 'Submitting...' : 'Submit Survey'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default SurveyPage;
