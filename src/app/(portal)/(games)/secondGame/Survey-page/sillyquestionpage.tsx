import { useState, ChangeEvent } from 'react';
import ProgressBar from '../ProgressBar/ProgressBar';
import styles from './sillyquestionpage.module.css';

interface SillyQuestionPageProps { 
  onFinish: () => void;
  progressProp: number; //==
}

const questions: string[] = [
  'To what extent is the desert lethargic?',
  'To what extent is the average computer active?',
  'To what extent does technology—devices and machines for manufacturing, entertainment, and productive processes (e.g., cars, computers, television sets)—have intentions?',
  'To what extent does the average fish have free will?',
  'To what extent is the average cloud good-looking?',
  'To what extent are pets useful?',
  'To what extent does the average mountain have free will?',
  'To what extent is the average amphibian lethargic?',
  'To what extent does a television set experience emotions?',
  'To what extent is the average robot good-looking?',
  'To what extent does the average robot have consciousness?',
  'To what extent do cows have intentions?',
  'To what extent does a car have free will?',
  'To what extent does the ocean have consciousness?',
  'To what extent is the average camera lethargic?',
  'To what extent is a river useful?',
  'To what extent does the average computer have a mind of its own?',
  'To what extent is a tree active?',
  'To what extent is the average kitchen appliance useful?',
  'To what extent does a cheetah experience emotions?',
  'To what extent does the environment experience emotions?',
  'To what extent does the average insect have a mind of its own?',
  'To what extent does a tree have a mind of its own?',
  'To what extent is technology—devices and machines for manufacturing, entertainment, and productive processes (e.g., cars, computers, television sets)—durable?',
  'To what extent is the average cat active?',
  'To what extent does the wind have intentions?',
  'To what extent is the forest durable?',
  'To what extent is a tortoise durable?',
  'To what extent does the average reptile have consciousness?',
  'To what extent is the average dog good-looking?',
];

const SillyQuestionPage: React.FC<SillyQuestionPageProps> = ({ onFinish, progressProp }) => {
  const [currentSection, setCurrentSection] = useState<number>(1);
  const [sliderValue, setSliderValue] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<string, number | string>>({});
  const [error, setError] = useState<boolean>(false);

  const handleSliderChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSliderValue(parseInt(event.target.value, 10));
    setError(false);
  };

  const handleAnswerChange = (question: string, value: number | string) => {
    setAnswers((prev) => ({ ...prev, [question]: value }));
    setError(false);
  };

  const handleNextClick = () => {
    if (currentSection === 1 && sliderValue === null) {
      setError(true);
    } else if (
      currentSection === 2 &&
      questions.some((question) => answers[question] === undefined)
    ) {
      setError(true);
    } else if (
      currentSection === 3 &&
      (!answers['interest'] ||
        !answers['depression'] ||
        !answers['employment'] ||
        (answers['employment'] === 'Other' && !answers['employmentOther']))
    ) {
      setError(true);
    } else if (currentSection === 3) {
      onFinish();
    } else {
      setError(false);
      setCurrentSection((prev) => prev + 1);
    }
  };

  return (
    <div className={styles.container}>
      {/* <Title /> */}
      <ProgressBar progressProp={progressProp} /> {/* //== */}
      {currentSection === 1 && (
        <div>
          <h1 className={styles.heading}>
            Please select a number from 1 to 7 that best describes your overall
            political views, with 1 being strongly liberal, 4 being centrist,
            and 7 being strongly conservative.
          </h1>
          <div className={styles.sliderContainer}>
            <div className={styles.sliderLabels}>
              {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                <span key={num} className={styles.sliderLabel}>
                  {num}
                </span>
              ))}
            </div>
            <div className={styles.sliderWrapper}>
              <input
                type="range"
                min="1"
                max="7"
                step="1"
                value={sliderValue || 4}
                onChange={handleSliderChange}
                className={styles.slider}
              />
              {sliderValue !== null && (
                <div
                  className={styles.sliderValue}
                  style={{
                    left: `calc(${((sliderValue - 1) / 6) * 100}% - 10px)`,
                  }}
                >
                  {sliderValue}
                </div>
              )}
            </div>
            <div className={styles.sliderDescriptors}>
              <span>Liberal</span>
              <span>Centrist</span>
              <span>Conservative</span>
            </div>
          </div>
          {error && (
            <p className={styles.error}>
              Please select a number before proceeding.
            </p>
          )}
        </div>
      )}

      {currentSection === 2 && (
        <div>
          <h1 className={styles.heading}>
            Please rate the extent to which you believe various stimuli possess
            certain capacities.
          </h1>
          <div className={styles.description}>
            <p>
              Next, we will ask you to rate the extent to which you believe
              various stimuli (e.g., technological or mechanical items, wild and
              domestic animals, and natural things) possess certain capacities.
              On a 0–10 scale (where 0 = “Not at All” and 10 = “Very much”),
              please rate the extent to which the stimulus possesses the
              capacity given.
            </p>
            <p>
              Please select a number to indicate your response. We will ask you
              about the extent to which the stimulus has a mind of its own, has
              free will, has intentions, has consciousness, can experience
              emotions, is good-looking, is durable, is lethargic, is active,
              and is useful.
            </p>
            <ul>
              <li>
                <strong>By "has a mind of its own"</strong> we mean able to do
                what it wants.
              </li>
              <li>
                <strong>By "has free will"</strong> we mean able to choose and
                control its own actions.
              </li>
              <li>
                <strong>By "has intentions"</strong> we mean has preferences and
                plans.
              </li>
              <li>
                <strong>By "can experience emotion"</strong> we mean it has
                feelings.
              </li>
              <li>
                <strong>By "has consciousness"</strong> we mean able to be aware
                of itself and its thoughts and feelings.
              </li>
              <li>
                <strong>By "good-looking"</strong> we mean attractive.
              </li>
              <li>
                <strong>By "lethargic"</strong> we mean moving slowly.
              </li>
              <li>
                <strong>By "active"</strong> we mean moving frequently and
                quickly.
              </li>
              <li>
                <strong>By "useful"</strong> we mean able to be used for
                something.
              </li>
            </ul>
          </div>
          <form className={styles.form}>
            <div className={styles.rangeHeader}>
              <span className={styles.rangeLabel}>Not at all</span>
              <span className={styles.rangeLabel}>Very much</span>
            </div>
            {questions.map((question) => (
              <div key={question} className={styles.questionRow}>
                <div className={styles.leftQuestion}>
                  <label className={styles.questionLabel}>{question}</label>
                </div>
                <div className={styles.radioGroup}>
                  {[...Array(11)].map((_, index) => (
                    <label key={index} className={styles.radioOption}>
                      <input
                        type="radio"
                        name={question}
                        value={index}
                        checked={answers[question] === index}
                        onChange={() => handleAnswerChange(question, index)}
                      />
                      {index}
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </form>
          {error && (
            <p className={styles.error}>
              Please answer all questions before proceeding.
            </p>
          )}
        </div>
      )}

      {currentSection === 3 && (
        <div>
          <h1 className={styles.heading}>
            Over the last 2 weeks, how often have you been bothered by any of
            the following problems?
          </h1>
          <div className={styles.grid}>
            <div className={styles.row}>
              <div className={styles.question}>
                Little interest or pleasure in doing things.
              </div>
              {[
                'Not at All',
                'Several Days',
                'More Than Half the Days',
                'Nearly Every Day',
              ].map((option) => (
                <label key={option} className={styles.radioOption}>
                  <input
                    type="radio"
                    name="interest"
                    value={option}
                    onChange={() => handleAnswerChange('interest', option)}
                  />
                  {option}
                </label>
              ))}
            </div>
            <div className={styles.row}>
              <div className={styles.question}>
                Feeling down, depressed, or hopeless.
              </div>
              {[
                'Not at All',
                'Several Days',
                'More Than Half the Days',
                'Nearly Every Day',
              ].map((option) => (
                <label key={option} className={styles.radioOption}>
                  <input
                    type="radio"
                    name="depression"
                    value={option}
                    onChange={() => handleAnswerChange('depression', option)}
                  />
                  {option}
                </label>
              ))}
            </div>
          </div>

          <h1 className={styles.heading}>
            How would you best describe your employment status?
          </h1>
          <div className={styles.verticalOptions}>
            <label className={styles.radioOption}>
              <input
                type="radio"
                name="employment"
                value="Part-time"
                onChange={() => handleAnswerChange('employment', 'Part-time')}
              />
              Employed Part-time
            </label>
            <label className={styles.radioOption}>
              <input
                type="radio"
                name="employment"
                value="Full-time"
                onChange={() => handleAnswerChange('employment', 'Full-time')}
              />
              Employed Full-time
            </label>
            <label className={styles.radioOption}>
              <input
                type="radio"
                name="employment"
                value="Unemployed"
                onChange={() => handleAnswerChange('employment', 'Unemployed')}
              />
              Unemployed
            </label>
            <label className={styles.radioOption}>
              <input
                type="radio"
                name="employment"
                value="Self-employed"
                onChange={() =>
                  handleAnswerChange('employment', 'Self-employed')
                }
              />
              Self-employed
            </label>
            <label className={styles.radioOption}>
              <input
                type="radio"
                name="employment"
                value="Other"
                onChange={() => handleAnswerChange('employment', 'Other')}
              />
              Other:
              <input
                type="text"
                className={styles.textInput}
                onChange={(e) =>
                  handleAnswerChange('employmentOther', e.target.value)
                }
              />
            </label>
          </div>
          {error && (
            <p className={styles.error}>
              Please answer all questions before proceeding.
            </p>
          )}
        </div>
      )}
      <div className={styles.buttonSection}>
        <button onClick={handleNextClick} className={styles.button}>
          Next
        </button>
      </div>
    </div>
  );
};

export default SillyQuestionPage;
