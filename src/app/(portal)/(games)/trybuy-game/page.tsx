'use client';

import React, { FC, useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';

import styles from './trybuy-game.module.css';
import ConsentFormPage from './consent-form/consent-form';
import Card from './Card/Card';
import EmailModal from './EmailModal';
import { Button } from '@/components/ui/button';
import ProgressBar from '@/components/ui/progress-bar';

interface FinalData {
  data: GameDecision[];
}

interface GameDecision {
  level: number;
  round: number;
  clicked: 'Try' | 'Buy' | 'Goodbye';
  technology: string;
  timestamp?: Date;
}

interface Technology {
  name: string;
  description: string;
}

type TryBuyGoodbyeGame = {
  onFinish?: (finalData: FinalData) => void;
};

const ItemTypes = {
  CARD: 'card',
};

const TechnologyCard = ({
  technology,
  isDraggable,
}: {
  technology: Technology;
  isDraggable: boolean;
}) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: ItemTypes.CARD,
    item: { technology },
    canDrag: isDraggable,
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  return (
    <div
      ref={drag}
      className={styles.technologyBox}
      style={{
        opacity: isDragging ? 0.5 : 1,
        cursor: isDraggable ? 'move' : 'default',
      }}
    >
      <div className={styles.techName}>{technology.name}</div>
      <br />
      <div className={styles.techDescription}>{technology.description}</div>
    </div>
  );
};

const DropBin = ({
  category,
  droppedTechnology,
  onDrop,
}: {
  category: 'Try' | 'Buy' | 'Goodbye';
  droppedTechnology: Technology | null;
  onDrop: (technology: Technology) => Promise<void>;
}) => {
  const [{ isOver }, dropRef] = useDrop(() => ({
    accept: ItemTypes.CARD,
    drop: async (item: { technology: Technology }) => {
      console.log(
        `Dropped item "${item.technology.name}" into ${category} box`,
      );
      await onDrop(item.technology);
    },
    collect: (monitor) => ({
      isOver: !!monitor.isOver(),
    }),
  }));

  return (
    <div
      ref={dropRef}
      className={styles.dropBin}
      style={droppedTechnology ? { border: 'none' } : {}}
    >
      {droppedTechnology ? (
        <div className={styles.droppedTechContainer}>
          <div className={styles.techName}>{droppedTechnology.name}</div>
          <br />
          <div className={styles.techDescription}>
            {droppedTechnology.description}
          </div>
        </div>
      ) : (
        <h3 style={{ margin: 0 }}>{category}</h3>
      )}
    </div>
  );
};

const TryDecisions: FC<TryBuyGoodbyeGame> = ({
  onFinish = (finalData: FinalData) => {},
}) => {
  const router = useRouter();

  const [currentElementIndex, setCurrentElementIndex] = useState(0);
  const [isSecondLevel, setIsSecondLevel] = useState(false);
  const [questionNumber, setQuestionNumber] = useState<number>(1);
  const [droppedTechnologies, setDroppedTechnologies] = useState<{
    Try: Technology | null;
    Buy: Technology | null;
    Goodbye: Technology | null;
  }>({ Try: null, Buy: null, Goodbye: null });

  const [data, setData] = useState<GameDecision[]>([]);
  const [technologies, setTechnologies] = useState<Technology[]>([]);
  const [isDraggable, setIsDraggable] = useState<boolean>(true);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [roundType, setRoundType] = useState<'Single' | 'Multiple'>('Single');

  const totalQuestions = 10;
  const currentGlobalQuestion = questionNumber + (isSecondLevel ? 5 : 0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentElementIndex]);

  const fetchTechnologies = async (): Promise<Technology[]> => {
    try {
      const response = await fetch('/api/getTechnologies');
      if (!response.ok) {
        throw new Error('Failed to Fetch Technologies');
      }
      const data = await response.json();
      return data.technologies;
    } catch (error) {
      console.error('Error Fetching Technologies:', error);
      return [];
    }
  };

  const generateNewTechnology = useCallback(async () => {
    const techList = await fetchTechnologies();
    if (techList.length === 0) return;
    const newTechnology = techList[Math.floor(Math.random() * techList.length)];
    setTechnologies([newTechnology]);
    setIsDraggable(true);
    setDroppedTechnologies({ Try: null, Buy: null, Goodbye: null });
    setRoundType('Single');
  }, []);

  const generateThreeRandomTechnologies = useCallback(async () => {
    const techList = await fetchTechnologies();
    if (techList.length < 3) return;
    const shuffled = techList.sort(() => 0.5 - Math.random());
    setTechnologies(shuffled.slice(0, 3));
    setIsDraggable(true);
    setDroppedTechnologies({ Try: null, Buy: null, Goodbye: null });
    setRoundType('Multiple');
  }, []);

  useEffect(() => {
    if (isSecondLevel) {
      generateThreeRandomTechnologies();
    } else {
      generateNewTechnology();
    }
  }, [
    questionNumber,
    isSecondLevel,
    generateNewTechnology,
    generateThreeRandomTechnologies,
  ]);

  const recordData = async (
    clickedOption: 'Try' | 'Buy' | 'Goodbye',
    technology: Technology,
    round: number,
  ) => {
    const currentLevel = isSecondLevel ? 2 : 1;
    const roundData: GameDecision = {
      level: currentLevel,
      round,
      clicked: clickedOption,
      technology: technology.name,
    };

    setData((oldData) => [...oldData, roundData]);
    setDroppedTechnologies((prev) => ({
      ...prev,
      [clickedOption]: technology,
    }));

    if (userEmail) {
      try {
        const response = await fetch('/api/saveGameResult', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: userEmail,
            datePlayed: new Date().toISOString(),
            level: currentLevel,
            round,
            technology: technology.name,
            association: clickedOption,
            roundType,
          }),
        });
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Failed to Save Game Result');
        }
      } catch (error) {
        console.error('Error Saving Game Result:', error);
      }
    }
  };

  const finish = () => {
    onFinish({ data });
    router.push('/games');
  };

  const incrementElement = () => {
    if (currentElementIndex >= elements.length - 1) return;
    setCurrentElementIndex((current) => current + 1);
  };

  const handleNextRound = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (!areAllTechnologiesPlaced()) return;

    if (questionNumber < 5) {
      setQuestionNumber((prev) => prev + 1);
      setDroppedTechnologies({ Try: null, Buy: null, Goodbye: null });
    } else {
      if (!isSecondLevel) {
        startSecondLevel();
      } else {
        proceedToResults();
      }
    }
  };

  const startSecondLevel = () => {
    setIsSecondLevel(true);
    setQuestionNumber(1);
    setDroppedTechnologies({ Try: null, Buy: null, Goodbye: null });
  };

  const proceedToResults = () => {
    setCurrentElementIndex(elements.length - 1);
  };

  const decrementElement = () => {
    if (currentElementIndex <= 0) return;
    setCurrentElementIndex((current) => current - 1);
  };

  const areAllTechnologiesPlaced = () => {
    if (roundType === 'Single') {
      return Object.values(droppedTechnologies).some((val) => val !== null);
    }
    return (
      droppedTechnologies.Try !== null &&
      droppedTechnologies.Buy !== null &&
      droppedTechnologies.Goodbye !== null
    );
  };

  const elements = [
    <ConsentFormPage
      key="consent"
      onConsentButtonClick={() => {
        setShowEmailModal(true);
        setCurrentElementIndex(1);
      }}
    />,
    showEmailModal && !userEmail ? (
      <EmailModal
        key="emailModal"
        onSubmit={(email) => {
          setUserEmail(email);
          setShowEmailModal(false);
          setCurrentElementIndex(2);
        }}
      />
    ) : null,
    <DndProvider backend={HTML5Backend} key="gameUI">
      <Card key="gameCard" className="gameCard" defaultButtons={false}>
        <div style={{ marginTop: '20px' }}>
          <ProgressBar
            currentQuestion={currentGlobalQuestion}
            totalQuestions={totalQuestions}
          />
        </div>
        <div
          style={{
            textAlign: 'center',
            marginBottom: '20px',
            paddingBottom: '10px',
          }}
        >
          <h1 style={{ margin: 0, fontSize: '2rem', fontWeight: 'bold' }}>
            Try, Buy, Goodbye
          </h1>
          <p style={{ margin: '10px 0' }}>
            Drag each of the three inanimate objects into one of the following
            categories.
          </p>
          <ul style={{ listStyleType: 'none', padding: 0 }}>
            <li>
              <strong>Try:</strong> The item you most want to experience
            </li>
            <li>
              <strong>Buy:</strong> The one you&apos;d like to purchase
            </li>
            <li>
              <strong>Goodbye:</strong> The one you wish to discard
            </li>
          </ul>
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '20px',
            marginBottom: '40px',
            flexWrap: 'wrap',
          }}
        >
          {technologies.map((technology) => {
            if (
              Object.values(droppedTechnologies).some(
                (t) => t && t.name === technology.name,
              )
            ) {
              return null;
            }
            return (
              <TechnologyCard
                key={technology.name}
                technology={technology}
                isDraggable={isDraggable}
              />
            );
          })}
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '20px',
            flexWrap: 'wrap',
          }}
        >
          {(['Try', 'Buy', 'Goodbye'] as const).map((category) => (
            <DropBin
              key={category}
              category={category}
              droppedTechnology={droppedTechnologies[category]}
              onDrop={async (technology) => {
                if (!droppedTechnologies[category]) {
                  await recordData(category, technology, questionNumber);
                }
              }}
            />
          ))}
        </div>

        <br />
        <br />

        <div
          style={{ display: 'flex', justifyContent: 'center', margin: '20px' }}
        >
          <Button
            onClick={handleNextRound}
            disabled={!areAllTechnologiesPlaced()}
          >
            Next
          </Button>
        </div>
      </Card>
    </DndProvider>,
    <Card key="results" className="resultPage" defaultButtons={false}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '20px',
        }}
      >
        <br />
        <br />

        <Button onClick={finish}>Home</Button>
        <Button
          onClick={() => {
            setQuestionNumber(1);
            setIsSecondLevel(false);
            setCurrentElementIndex(0);
            setData([]);
            setDroppedTechnologies({ Try: null, Buy: null, Goodbye: null });
            setUserEmail(null);
            generateNewTechnology();
          }}
        >
          Play Again
        </Button>
      </div>
    </Card>,
  ];

  return <div>{elements[currentElementIndex]}</div>;
};

export default TryDecisions;
