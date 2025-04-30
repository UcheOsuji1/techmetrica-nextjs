'use client';

import { useState } from 'react';
import FilterPanel from './FilterPanel';
import { FilterState } from '../types';
import ResultsTable, { Result } from './ResultsTable';

interface ClientFilterPanelProps {
  initialFilters: FilterState;
  onFilterSubmit: string; // API endpoint to submit to
}

export default function ClientFilterPanel({
  initialFilters,
  onFilterSubmit,
}: ClientFilterPanelProps) {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<Result[]>([]);
  const [error, setError] = useState<string | null>(null);

  // This function will be passed to FilterPanel
  const handleSubmit = async (filters: FilterState) => {
    setLoading(true);
    setError(null);
    setResults([]);

    try {
      const params = new URLSearchParams();
      const queryType = localStorage.getItem('queryType') || 'exhaustive';
      const sampleSize = localStorage.getItem('sampleSize') || '100';

      params.append('queryType', queryType);
      params.append('sampleSize', sampleSize);

      // Add filter parameters
      if (filters.games && filters.games.length) {
        filters.games.forEach((game) => params.append('games', game));
      }

      if (filters.dateRange.start) {
        params.append('dateRange.start', filters.dateRange.start);
      }

      if (filters.dateRange.end) {
        params.append('dateRange.end', filters.dateRange.end);
      }

      // Add survey filters
      const surveyFilters = filters.surveyFilters;
      if (surveyFilters) {
        Object.entries(surveyFilters).forEach(([category, values]) => {
          if (values && values.length > 0) {
            params.append(`surveyFilters.${category}`, JSON.stringify(values));
          }
        });
      }

      // Directly use the endpoint string rather than template literal
      const endpoint = onFilterSubmit || '/api/admin/query';
      console.log('Submitting query to:', endpoint);
      console.log('With params:', Object.fromEntries(params));

      const response = await fetch(`${endpoint}?${params}`);

      if (!response.ok) {
        throw new Error(`Query failed: ${await response.text()}`);
      }

      const data = await response.json();
      if (!Array.isArray(data)) {
        throw new Error('Invalid response format: Expected an array');
      }

      setResults(data);
    } catch (error) {
      console.error('Query error:', error);
      setError(
        error instanceof Error ? error.message : 'Unknown error occurred',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <FilterPanel
        initialFilters={initialFilters}
        onSubmit={handleSubmit}
        loading={loading}
      />

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded my-4">
          {error}
        </div>
      )}

      {loading ? (
        <div className="text-center p-4">Loading results...</div>
      ) : results.length > 0 ? (
        <ResultsTable results={results} />
      ) : (
        !error && (
          <div className="text-center p-4 text-gray-500">
            Use the filters above to query data
          </div>
        )
      )}
    </div>
  );
}
