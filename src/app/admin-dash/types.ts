import {
  Sex,
  Gender,
  Ethnicity,
  IncomeLevel,
  EducationLevel,
  EmploymentStatus,
  EmploymentSector,
  HousingStatus,
} from '../survey/SurveyTypes';

export type QueryType = 'exhaustive' | 'sample';

export interface SurveyFilters {
  sexes: Sex[];
  genders: Gender[];
  ethnicities: Ethnicity[];
  incomeLevels: IncomeLevel[];
  educationLevels: EducationLevel[];
  employmentStatuses: EmploymentStatus[];
  employmentSectors: EmploymentSector[];
  housingStatuses: HousingStatus[];
}

export interface FilterState {
  games: string[];
  dateRange: {
    start: string;
    end: string;
  };
  surveyFilters: SurveyFilters;
}

export interface Game {
  gameID: number;
  name: string;
}

export interface Questionnaire {
  id: string;
  name: string;
}
