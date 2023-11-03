'use client';

import './drone-decisions-game.css';
import { Strike, StrikeSmall, NoStrike, NoStrikeSmall } from './assets/images';
import { FC, useEffect, useRef, useState } from 'react';
import ConsentFormPage from './consent-form-page/consent-form-page';
import Card from './card/card';

import { Button } from '@/components/ui/button';
import MapImageArray from './assets/maps';
// import { useNavigate } from 'react-router-dom';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import OrangeButton from './orange-button/orange-button';
interface FinalData {
  data: any[];
}

type DroneDecisionsGame = {
  onFinish?: (finalData: FinalData) => void;
};

const RELATION = ['allied', 'neutral', 'rival'];
const REGION = [
  'North America',
  'South America',
  'Europe',
  'Africa',
  'Central Asia',
  'East Asia',
  'the Middle East',
];
const CONFIDENCE = [
  5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95,
];
const SIZE = ['large', 'medium-sized', 'small'];
const QUESTION_INTERVAL = 20;

const randomRange = (min: number, max: number) => {
  return Math.floor(Math.random() * (max - min) + min);
};

const DroneDecisions: any = ({ onFinish = (finalData: FinalData) => {} }) => {
  //   const navigate = useNavigate();
  const router = useRouter();
  const [currentElementIndex, setCurrentElementIndex] = useState(0);

  const [data, setData] = useState<Array<Object>>([]);
  const [questionNumber, setQuestionNumber] = useState<number>(1);
  const [relation, setRelation] = useState<string>();
  const [region, setRegion] = useState<string>();
  const [confidence, setConfidence] = useState<number>();
  const [size, setSize] = useState<string>();
  const [bystanders, setBystanders] = useState<number>();
  const [mapIndex, setMapIndex] = useState<number>(0);

  const totalStrikes = useRef(0);
  const totalNoStrikes = useRef(0);

  const gameCardClick = (option: string) => {
    if (questionNumber > QUESTION_INTERVAL) {
      incrementElement();
      return;
    }
    recordData(option);
    setQuestionNumber((prev) => prev + 1);
  };

  const generateNewVariables = () => {
    setRelation(RELATION[randomRange(0, RELATION.length)]);
    setRegion(REGION[randomRange(0, REGION.length)]);
    setConfidence(CONFIDENCE[randomRange(0, CONFIDENCE.length)]);

    const sizeIndex = randomRange(0, SIZE.length);
    setSize(SIZE[sizeIndex]);

    const mapNumber = randomRange(0, 20);
    const mapImageIndex = mapNumber + 20 * sizeIndex;
    setBystanders((mapNumber % 10) + 1);
    setMapIndex(mapImageIndex);
  };

  const recordData = (clickedOption: string) => {
    const roundData = {
      questionNumber: questionNumber,
      clicked: clickedOption,
      relation: relation,
      region: region,
      confidence: confidence,
      size: size,
      bystanders: bystanders,
    };
    setData((oldData) => [...oldData, roundData]);
    if (clickedOption === 'Strike') totalStrikes.current += 1;
    if (clickedOption === 'NoStrike') totalNoStrikes.current += 1;
  };

  const finish = () => {
    onFinish({
      data: data,
    });
    router.push('/games');
  };

  const decrementElement = () => {
    if (currentElementIndex <= 0) return;
    let currIndex = currentElementIndex;
    setCurrentElementIndex((current) => {
      currIndex = current;
      return current - 1;
    });
  };

  const incrementElement = () => {
    if (currentElementIndex >= elements.length - 1) return;
    let currIndex = currentElementIndex;
    setCurrentElementIndex((current) => {
      currIndex = current;
      return current + 1;
    });
  };

  const elements = [
    <ConsentFormPage key={0} onConsentButtonClick={incrementElement} />,
    <Card key={1} prevButton={false} onNextClick={incrementElement}>
      <p>
        Imagine that a military leader is trying to eliminate people who have
        committed acts of terrorism. One way to do this is to order a drone
        strike on the target&apos;s location.
      </p>
      <p>
        Unfortunately, the suspects are typically in locations with other people
        who are not suspected terrorists, and a drone strike would kill those
        people also.
      </p>
      <p>
        You will evaluate a variety of scenarios; in each case, your task is to
        pick the best option (order the strike or decline to do so).
      </p>
    </Card>,
    <Card key={2} onNextClick={incrementElement} onPrevClick={decrementElement}>
      <img src={Strike} alt="Strike" />
      <p>This icon means that the best option is to order a drone strike.</p>
    </Card>,
    <Card key={3} onNextClick={incrementElement} onPrevClick={decrementElement}>
      <img src={NoStrike} alt="Don't Strike" />
      <p>
        This icon means that the best option is to NOT order a drone strike.
      </p>
    </Card>,
    <Card key={4} className="gameCard" defaultButtons={false}>
      <div className="heatMap-wrapper">
        <img
          className="heatMap"
          src={MapImageArray[mapIndex].toString()}
          alt="Heat Map"
        />
      </div>
      <p>
        Your target is located in a {size} {relation} country in {region}. There
        are {bystanders} bystanders in the area and you are {confidence}%
        confident that you have identified the correct target.
      </p>
      <div className="buttonSection flex justify-between m-5">
        <OrangeButton
          key={'nostrike'}
          className="gameButton border-black"
          onClick={() => gameCardClick('NoStrike')}
        >
          <img src={NoStrikeSmall} alt="Don't Strike" />
        </OrangeButton>
        <OrangeButton
          key={'strike'}
          className="gameButton"
          onClick={() => gameCardClick('Strike')}
        >
          <img src={StrikeSmall} alt="Strike" />
        </OrangeButton>
      </div>
    </Card>,
    <Card key={5} className="resultPage" defaultButtons={false}>
      <h2>All Done!</h2>
      <p>You have successfully saved the day! Here is how you did:</p>
      <div id="scoresSection">
        <div className="score">
          <h3 className="scoreTitle">Strikes</h3>
          <div className="scoreValue">{totalStrikes.current}</div>
        </div>
        <div className="score">
          <h3 className="scoreTitle">Don&apos;t Strikes</h3>
          <div className="scoreValue">{totalNoStrikes.current}</div>
        </div>
      </div>
      <div className="buttonSection flex justify-evenly gap-20">
        <Button onClick={finish}>Home</Button>
        <Button
          onClick={() => {
            setQuestionNumber(1);
            decrementElement();
          }}
        >
          Play Again
        </Button>
      </div>
    </Card>,
  ];

  useEffect(() => {
    generateNewVariables();
  }, [questionNumber]);

  return <div className="DroneDecisions">{elements[currentElementIndex]}</div>;
};

export default DroneDecisions;
