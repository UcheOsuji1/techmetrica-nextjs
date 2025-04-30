import React from 'react';

interface ProgressBarProps {
  currentQuestion: number;
  totalQuestions: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  currentQuestion,
  totalQuestions,
}) => {
  const percentage = (currentQuestion / totalQuestions) * 100;

  return (
    <div
      style={{
        width: '80%',
        backgroundColor: '#ff2c2c1a',
        height: '20px',
        borderRadius: '10px',
        margin: '0 auto 20px auto',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: `${percentage}%`,
          backgroundColor: '#ff2c2c',
          height: '100%',
          transition: 'width 1s ease-in-out',
        }}
      />
    </div>
  );
};

export default ProgressBar;
