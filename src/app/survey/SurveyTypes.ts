// Sex
export type Sex = 'Male' | 'Female';

export const sexes: Sex[] = ['Male', 'Female'];

// Gender
export type Gender =
  | 'Male'
  | 'Female'
  | 'Non-binary'
  | 'Other'
  | 'Prefer not to Answer';

export const genders: Gender[] = [
  'Male',
  'Female',
  'Non-binary',
  'Other',
  'Prefer not to Answer',
];

// Ethnicity
export type Ethnicity =
  | 'Hispanic or Latino'
  | 'Black or African American'
  | 'White'
  | 'Asian'
  | 'American Indian or Alaska Native'
  | 'Native Hawaiian or Pacific Islander'
  | 'Other';

export const ethnicities: Ethnicity[] = [
  'Hispanic or Latino',
  'Black or African American',
  'White',
  'Asian',
  'American Indian or Alaska Native',
  'Native Hawaiian or Pacific Islander',
  'Other',
];

// Income Level
export type IncomeLevel =
  | 'Less than $20,000'
  | '$20,000 - $39,999'
  | '$40,000 - $59,999'
  | '$60,000 - $79,999'
  | '$80,000 - $99,999'
  | '$100,000 - $149,999'
  | '$150,000 or more'
  | 'Prefer not to say';

export const incomeLevels: IncomeLevel[] = [
  'Less than $20,000',
  '$20,000 - $39,999',
  '$40,000 - $59,999',
  '$60,000 - $79,999',
  '$80,000 - $99,999',
  '$100,000 - $149,999',
  '$150,000 or more',
  'Prefer not to say',
];

// Education Level
export type EducationLevel =
  | 'No formal education'
  | 'Some high school'
  | 'High school graduate'
  | 'Some college'
  | 'Associate degree'
  | 'Bachelors degree'
  | 'Masters degree'
  | 'Doctoral or professional degree';

export const educationLevels: EducationLevel[] = [
  'No formal education',
  'Some high school',
  'High school graduate',
  'Some college',
  'Associate degree',
  'Bachelors degree',
  'Masters degree',
  'Doctoral or professional degree',
];

// Employment Status
export type EmploymentStatus =
  | 'Employed full-time'
  | 'Employed part-time'
  | 'Unemployed'
  | 'Student'
  | 'Retired'
  | 'Self-employed'
  | 'Unable to work';

export const employmentStatuses: EmploymentStatus[] = [
  'Employed full-time',
  'Employed part-time',
  'Unemployed',
  'Student',
  'Retired',
  'Self-employed',
  'Unable to work',
];

// Employment Sector
export type EmploymentSector =
  | 'Technology'
  | 'Healthcare'
  | 'Education'
  | 'Finance'
  | 'Retail'
  | 'Manufacturing'
  | 'Construction'
  | 'Hospitality'
  | 'Transportation'
  | 'Government'
  | 'Nonprofit'
  | 'Freelance/Gig work'
  | 'Military'
  | 'Entertainment/Media'
  | 'Scientific/Research'
  | 'Legal'
  | 'Agriculture'
  | 'Real Estate'
  | 'Other'
  | 'Unemployed';

export const employmentSectors: EmploymentSector[] = [
  'Technology',
  'Healthcare',
  'Education',
  'Finance',
  'Retail',
  'Manufacturing',
  'Construction',
  'Hospitality',
  'Transportation',
  'Government',
  'Nonprofit',
  'Freelance/Gig work',
  'Military',
  'Entertainment/Media',
  'Scientific/Research',
  'Legal',
  'Agriculture',
  'Real Estate',
  'Other',
  'Unemployed',
];

// Housing Status
export type HousingStatus =
  | 'Own home'
  | 'Rent home/apartment'
  | 'Live with family'
  | 'Temporary housing'
  | 'Homeless'
  | 'Other';

export const housingStatuses: HousingStatus[] = [
  'Own home',
  'Rent home/apartment',
  'Live with family',
  'Temporary housing',
  'Homeless',
  'Other',
];

// A complete survey response interface
export interface SurveyResponse {
  sex: Sex;
  gender: Gender;
  age: number;
  ethnicity: Ethnicity;
  children: boolean;
  served_in_military: boolean;
  income_level: IncomeLevel;
  education_level: EducationLevel;
  employment_status: EmploymentStatus;
  employment_sector: EmploymentSector;
  housing_status: HousingStatus;
}
