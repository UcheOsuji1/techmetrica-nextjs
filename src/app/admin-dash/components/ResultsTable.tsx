'use client';

export interface Result {
  id: string;
  email: string;
  username: string;
  games_played: string;
  technology: string;
  association: string;
  survey_data: string;
  game_result_data: string;
}

interface ResultsTableProps {
  results: Result[];
}

export default function ResultsTable({ results }: ResultsTableProps) {
  if (!results.length) {
    return <div className="text-center p-4">No results found</div>;
  }

  const renderSurveyData = (surveyData: string) => {
    try {
      const parsed = JSON.parse(surveyData);
      return (
        <div className="text-xs">
          {Object.entries(parsed)
            .filter(([_, value]) => value !== null)
            .map(([key, value]) => (
              <div key={key}>
                <strong>{key.replace(/_/g, ' ')}:</strong> {String(value)}
              </div>
            ))}
        </div>
      );
    } catch (error) {
      return <span className="text-red-500">Invalid data format</span>;
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 border">ID</th>
            <th className="p-2 border">Username</th>
            <th className="p-2 border">Email</th>
            <th className="p-2 border">Games Played</th>
            <th className="p-2 border">Technology</th>
            <th className="p-2 border">Association</th>
            <th className="p-2 border">Survey Data</th>
          </tr>
        </thead>
        <tbody>
          {results.map((result) => (
            <tr key={result.id} className="hover:bg-gray-50">
              <td className="p-2 border">{result.id}</td>
              <td className="p-2 border">{result.username}</td>
              <td className="p-2 border">{result.email}</td>
              <td className="p-2 border">{result.games_played || 'None'}</td>
              <td className="p-2 border">{result.technology || 'N/A'}</td>
              <td className="p-2 border">{result.association || 'N/A'}</td>
              <td className="p-2 border">
                {renderSurveyData(result.survey_data)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
