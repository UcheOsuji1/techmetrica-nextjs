import { useState, ChangeEvent } from 'react';
import Title from '../Title/Title'; // Adjust the path to your Title component
import styles from './sillyquestionpage.module.css'; // Importing the CSS module

const SillyQuestionPage: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [year, setYear] = useState<string>(''); // State to store the entered year
  const [isYearEntered, setIsYearEntered] = useState<boolean>(false); // State to track if a value is entered
  const [selectedOption, setSelectedOption] = useState<string | null>(null); // State to track option selection

  // Function to handle year input change
  const handleYearChange = (e: ChangeEvent<HTMLInputElement>) => {
    setYear(e.target.value);
    setIsYearEntered(e.target.value.length > 0); // Enable button when input is not empty
  };

  // Handle option selection
  const handleOptionClick = (option: string) => {
    setSelectedOption(option);
  };

  // Function to trigger when the "Done" button is clicked
  const handleDoneClick = () => {
    if (isYearEntered && selectedOption) {
      onFinish(); // Call onFinish when both year and option are entered
    }
  };

  return (
    <div className={styles.container}>
      <Title /> {/* Importing the Title component */}

      <h1 className={styles.heading}>We need to start with a silly question to make sure you're a real person.</h1>
      <label htmlFor="year" className={styles.label}>What year is it?</label>
      <input
        id="year"
        type="text"
        value={year}
        onChange={handleYearChange}
        className={styles.input}
      />

      <h2 className={styles.heading}>And one more silly question. What is the opposite of hot?</h2>
      <div className={styles.options}>
        <button
          className={`${styles.option} ${selectedOption === 'White' ? styles.selectedOption : ''}`}
          onClick={() => handleOptionClick('White')}
        >
          White
        </button>
        <button
          className={`${styles.option} ${selectedOption === 'Brown' ? styles.selectedOption : ''}`}
          onClick={() => handleOptionClick('Brown')}
        >
          Brown
        </button>
        <button
          className={`${styles.option} ${selectedOption === 'Cold' ? styles.selectedOption : ''}`}
          onClick={() => handleOptionClick('Cold')}
        >
          Cold
        </button>
        <button
          className={`${styles.option} ${selectedOption === 'Plaid' ? styles.selectedOption : ''}`}
          onClick={() => handleOptionClick('Plaid')}
        >
          Plaid
        </button>
      </div>

      <div className={styles.doneButtonContainer}>
        <button
          className={`${styles.doneButton} ${isYearEntered && selectedOption ? styles.activeDoneButton : ''}`}
          onClick={handleDoneClick}
          disabled={!isYearEntered || !selectedOption}
        >
          Done
        </button>
      </div>
    </div>
  );
};

export default SillyQuestionPage;






