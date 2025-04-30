'use client';

import { useState, useEffect } from 'react';
import { FilterState, QueryType, SurveyFilters } from './types';
import ClientFilterPanel from './components/ClientFilterPanel';

export default function AdminDashboard() {
  const emptySurveyFilters: SurveyFilters = {
    sexes: [],
    genders: [],
    ethnicities: [],
    incomeLevels: [],
    educationLevels: [],
    employmentStatuses: [],
    employmentSectors: [],
    housingStatuses: [],
  };

  const initialFilters: FilterState = {
    games: [],
    dateRange: {
      start: '',
      end: '',
    },
    surveyFilters: emptySurveyFilters,
  };

  const [queryType, setQueryType] = useState<QueryType>('exhaustive');
  const [sampleSize, setSampleSize] = useState<number>(100);

  // Load saved preferences
  useEffect(() => {
    const savedQueryType = localStorage.getItem('queryType');
    if (savedQueryType) {
      setQueryType(savedQueryType as QueryType);
    }

    const savedSampleSize = localStorage.getItem('sampleSize');
    if (savedSampleSize) {
      setSampleSize(parseInt(savedSampleSize, 10));
    }
  }, []);

  // Save preferences
  useEffect(() => {
    localStorage.setItem('queryType', queryType);
    localStorage.setItem('sampleSize', sampleSize.toString());
  }, [queryType, sampleSize]);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>

      <div className="bg-white p-4 rounded shadow mb-4">
        <h2 className="text-lg font-semibold mb-3">Query Settings</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="flex items-center mb-2">
              <input
                type="radio"
                name="queryType"
                value="exhaustive"
                checked={queryType === 'exhaustive'}
                onChange={() => setQueryType('exhaustive')}
                className="mr-2"
              />
              <span>Exhaustive Query (all matches)</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="queryType"
                value="sample"
                checked={queryType === 'sample'}
                onChange={() => setQueryType('sample')}
                className="mr-2"
              />
              <span>Sample Query (random subset)</span>
            </label>
          </div>

          {queryType === 'sample' && (
            <div>
              <label htmlFor="sampleSize" className="block mb-1">
                Sample Size
              </label>
              <input
                id="sampleSize"
                type="number"
                value={sampleSize}
                onChange={(e) => setSampleSize(Number(e.target.value))}
                className="p-1 border rounded w-24"
                min="1"
              />
            </div>
          )}
        </div>
      </div>

      <ClientFilterPanel
        initialFilters={initialFilters}
        onFilterSubmit="/api/admin/query"
      />
    </div>
  );
}
