'use client';

import dynamic from 'next/dynamic';

// Use dynamic import to solve potential hydration issues
const SurveyPage = dynamic(() => import('./SurveyPage'), {
  ssr: false,
  loading: () => <p className="text-center p-8">Loading survey...</p>,
});

export default function SurveyPageRoute() {
  return (
    <div className="container mx-auto py-8">
      <SurveyPage />
    </div>
  );
}
