import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function EmailModal({
  onSubmit,
}: {
  onSubmit: (email: string) => void;
}) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      await fetch('/api/user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          username: email.split('@')[0],
          survey: {
            political_attitudes: '4',
            political_party: 'Not Specified',
            subscribed: false,
            strong_democrate: false,
            closer_party_affiliation: 'Not Specified',
            ethnicity: 'Not Specified',
            gender: 'Not Specified',
            ladder: '5',
          },
        }),
      });
      onSubmit(email);
    } catch (error) {
      setError('Failed to save email. Please try again.');
      console.error('Error saving user:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full mx-4">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">
          Consent Form
        </h2>
        <p className="text-gray-600 mb-6">
          Please enter your email to participate in the game. Your email will be
          used for research purposes only.
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Email Address
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your email"
              disabled={isSubmitting}
            />
          </div>
          {error && <div className="text-red-500 text-sm">{error}</div>}
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Continue to Game'}
          </Button>
        </form>
      </div>
    </div>
  );
}
