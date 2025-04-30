'use client';

import { useState, useEffect } from 'react';
import { FilterState, SurveyFilters } from '../types';
import {
  sexes,
  genders,
  ethnicities,
  incomeLevels,
  educationLevels,
  employmentStatuses,
  employmentSectors,
  housingStatuses,
} from '@/app/survey/SurveyTypes';

interface FilterPanelProps {
  initialFilters: FilterState;
  onSubmit: (filters: FilterState) => Promise<void>;
  loading: boolean;
}

const Spinner = () => (
  <div className="animate-spin h-5 w-5 border-t-2 border-b-2 border-blue-500 rounded-full"></div>
);

export default function FilterPanel({
  initialFilters,
  onSubmit,
  loading,
}: FilterPanelProps) {
  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [games, setGames] = useState<Array<{ gameID: string; name: string }>>(
    [],
  );
  const [fetchLoading, setFetchLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchGames();
  }, []);

  const fetchGames = async () => {
    setFetchLoading(true);
    setError(null);
    try {
      const gamesRes = await fetch('/api/admin/games');

      if (!gamesRes.ok) {
        throw new Error('Failed to fetch games');
      }

      const gamesData = await gamesRes.json();
      setGames(gamesData);
    } catch (error) {
      console.error('Failed to fetch games:', error);
      setError('Failed to load games. Please try again.');
    } finally {
      setFetchLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(filters);
  };

  const handleGameToggle = (gameID: string) => {
    setFilters((prev) => ({
      ...prev,
      games: prev.games.includes(gameID)
        ? prev.games.filter((id) => id !== gameID)
        : [...prev.games, gameID],
    }));
  };

  const handleDateChange = (field: 'start' | 'end', value: string) => {
    setFilters((prev) => ({
      ...prev,
      dateRange: {
        ...prev.dateRange,
        [field]: value,
      },
    }));
  };

  const toggleSurveyFilter = <T,>(category: keyof SurveyFilters, value: T) => {
    setFilters((prev) => {
      const currentValues = prev.surveyFilters[category] as T[];
      const newValues = currentValues.includes(value)
        ? currentValues.filter((item) => item !== value)
        : [...currentValues, value];

      return {
        ...prev,
        surveyFilters: {
          ...prev.surveyFilters,
          [category]: newValues,
        },
      };
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow mb-4">
      <h2 className="text-lg font-semibold mb-3">Filters</h2>

      {/* Games Section */}
      <div className="mb-4">
        <h3 className="font-medium mb-2">Games</h3>
        {fetchLoading ? (
          <p>Loading games...</p>
        ) : error ? (
          <p className="text-red-500">{error}</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {games.map((game) => (
              <label key={game.gameID} className="flex items-center">
                <input
                  type="checkbox"
                  checked={filters.games.includes(game.gameID)}
                  onChange={() => handleGameToggle(game.gameID)}
                  className="mr-2"
                />
                {game.name}
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Date Range Section */}
      <div className="mb-4">
        <h3 className="font-medium mb-2">Date Range</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label htmlFor="start-date" className="block mb-1">
              Start Date
            </label>
            <input
              id="start-date"
              type="date"
              value={filters.dateRange.start}
              onChange={(e) => handleDateChange('start', e.target.value)}
              className="p-1 border rounded w-full"
            />
          </div>
          <div>
            <label htmlFor="end-date" className="block mb-1">
              End Date
            </label>
            <input
              id="end-date"
              type="date"
              value={filters.dateRange.end}
              onChange={(e) => handleDateChange('end', e.target.value)}
              className="p-1 border rounded w-full"
            />
          </div>
        </div>
      </div>

      {/* Sex */}
      <div className="mb-3">
        <h4 className="text-sm font-medium mb-1">Sex</h4>
        <div className="flex flex-wrap gap-3">
          {sexes.map((sex) => (
            <label key={sex} className="flex items-center">
              <input
                type="checkbox"
                checked={filters.surveyFilters.sexes.includes(sex)}
                onChange={() => toggleSurveyFilter('sexes', sex)}
                className="mr-1"
              />
              {sex}
            </label>
          ))}
        </div>
      </div>

      {/* Gender */}
      <div className="mb-3">
        <h4 className="text-sm font-medium mb-1">Gender</h4>
        <div className="flex flex-wrap gap-3">
          {genders.map((gender) => (
            <label key={gender} className="flex items-center">
              <input
                type="checkbox"
                checked={filters.surveyFilters.genders.includes(gender)}
                onChange={() => toggleSurveyFilter('genders', gender)}
                className="mr-1"
              />
              {gender}
            </label>
          ))}
        </div>
      </div>

      {/* Ethnicity */}
      <div className="mb-3">
        <h4 className="text-sm font-medium mb-1">Ethnicity</h4>
        <div className="flex flex-wrap gap-3">
          {ethnicities.map((ethnicity) => (
            <label key={ethnicity} className="flex items-center">
              <input
                type="checkbox"
                checked={filters.surveyFilters.ethnicities.includes(ethnicity)}
                onChange={() => toggleSurveyFilter('ethnicities', ethnicity)}
                className="mr-1"
              />
              {ethnicity}
            </label>
          ))}
        </div>
      </div>

      <div className="flex justify-center mt-4">
        <button
          type="submit"
          disabled={loading}
          className={`px-4 py-2 rounded ${
            loading
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          }`}
        >
          {loading ? 'Processing...' : 'Query Data'}
        </button>
      </div>
    </form>
  );
}
