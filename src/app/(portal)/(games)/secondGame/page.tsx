'use client';

import styles from './folkTheories-game.module.css'; //folk theories css, copy of robot css file

// import metaphorImages from './assets/metaphors.ts';
// import metaphorSentences from './assets/metaphors.ts';

import { metaphorImages, metaphorSentences } from './assets/metaphors.ts';

import { cn } from '@/lib/utils';
import { map } from 'zod';
import { NoStrike, NoStrikeSmall } from './assets/images';
import { FC, useCallback, useEffect, useRef, useState } from 'react';
import robotImages from './assets/robots.ts';
import ConsentFormPage from './consent-form-page/consent-form-page';
import Card from './card/card';

import ProgressBar from './ProgressBar/ProgressBar'; //==
import SillyQuestionPage from './Survey-page/sillyquestionpage'; // Make sure the file name and path are correct

import { Button } from '@/components/ui/button';

// import { useNavigate } from 'react-router-dom';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import OrangeButton from './orange-button/orange-button';

interface FinalData {
  data: any[];
}

type dataT = {
  selected: boolean;
  photo: string;
};
type robotState = {
  [key in (typeof robotImages)[number]['key']]: dataT[];
};

const Metaphors: any = ({ onFinish = (finalData: FinalData) => {} }) => {
  //   const navigate = useNavigate();
  const router = useRouter();
  const [currentElementIndex, setCurrentElementIndex] = useState(0);

  const [data, setData] = useState<robotState>({});
  const [robotIndex, setRobotIndex] = useState<number>(0);

  const [metaphorIndex, setMetaphorIndex] = useState<number>(0); //--

  const [progress, setProgress] = useState(0); //==

  const gameCardClick = (option: string) => {
    //forward/backward button

    if (option === 'forward') {
      if (
        metaphorIndex + 1 >= metaphorSentences.length &&
        metaphorSentences[metaphorIndex]?.key
      ) {
        //if all questions done, go to next page
        incrementElement();
        return;
      }
      // if (metaphorIndex + 1 >= metaphorSentences.length && data[metaphorSentences[metaphorIndex]?.key]) {//if all questions done, go to next page
      //   incrementElement()
      //   return
      // }
      setProgress(progress + (1 / robotImages.length) * 100); //==

      setMetaphorIndex((prev) => prev + 2); //updates the metaphorIndex
      console.log(metaphorIndex);
      // if (data[metaphorSentences[metaphorIndex]?.key]) { //**
      //   setMetaphorIndex(prev => prev + 1); //updates the metaphorIndex
      //   console.log(metaphorIndex);
      // }
    } else {
      if (!metaphorIndex) return;
      setProgress(progress - (1 / robotImages.length) * 100); //==
      setMetaphorIndex((prev) => prev - 2); //updates the metaphorIndex
    }
  };

  const finish = () => {
    onFinish({
      data: data as any,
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

  // function capitalizeFirstLetter(str) {
  //   return str.charAt(0).toUpperCase() + str.slice(1);
  // }

  const handleClickMetaphor = (index) => {
    const name = robotImages[robotIndex].key; //name = Afraid
    setData((state) => ({
      ...state,
      [name]: robotImages[robotIndex].data.map((photo, i) => ({
        selected: index === i,
        photo: photo,
      })),
    }));
  };

  const checkIsSelected = (index) => {
    const name = robotImages[robotIndex].key;
    // selectedPic
    const selectedPic = data[name]?.find((item) => item.selected)?.photo;
    if (selectedPic === robotImages[robotIndex].data[index]) return true;
    return false;
  };

  const elements = [
    <ConsentFormPage key={0} onConsentButtonClick={incrementElement} />,
    // pictures
    <Card key={4} className={styles.gameCard} defaultButtons={false}>
      <ProgressBar progressProp={progress} /> {/* //== */}
      <h4 className={styles.upperHeader}>
        Which metaphor best describes your relationship with your phone?
      </h4>
      <h3 className={styles.metaphorHeader1}>
        {metaphorSentences[metaphorIndex]?.key}{' '}
        {/* update the metaphor name in each forward button press */}
        {/* {capitalizeFirstLetter(metaphorSentences[metaphorIndex]?.key)} */}
        {/* displays multi-tool */}
      </h3>
      <h3 className={styles.metaphorHeader2}>
        {metaphorSentences[metaphorIndex + 1]?.key}{' '}
        {/* update the metaphor name in each forward button press */}
        {/* {capitalizeFirstLetter(metaphorSentences[metaphorIndex + 1]?.key)} */}
        {/* displays boredom */}
      </h3>
      <div className={styles.robotGameContainer}>
        <div className={styles.robotGameWrapper}>
          <div
            className={cn(
              styles.metaphorWrapper,
              checkIsSelected(0) && styles.selected,
            )}
            onClick={() => handleClickMetaphor(0)}
          >
            <p>
              <img
                className={styles.metaphorImage}
                src={metaphorImages[metaphorIndex]}
              />
              {metaphorSentences[metaphorIndex]?.data.toString()}{' '}
              {/* display metaphor sentence */}
            </p>
          </div>
          <div
            className={cn(
              styles.metaphorWrapper,
              checkIsSelected(1) && styles.selected,
            )}
            onClick={() => handleClickMetaphor(1)}
          >
            <p>
              <img
                className={styles.metaphorImage}
                src={metaphorImages[metaphorIndex + 1]}
              />
              {metaphorSentences[metaphorIndex + 1]?.data.toString()}
            </p>
          </div>
        </div>
      </div>
      {/* here is timer component*/}
      {/*buttons*/}
      <div className="buttonSection flex justify-between m-5">
        <button
          key="backward"
          className={cn(
            styles.gameButton,
            metaphorIndex === 0 && styles.disabled,
          )} //in the end, className=gameButton or className=gameButton disabled
          onClick={() => gameCardClick('backward')}
        >
          ←
        </button>
        {robotIndex + 1 < robotImages.length ? (
          <button
            key="forward"
            className={cn(
              styles.gameButton,
              !data[metaphorSentences[metaphorIndex]?.key] && styles.disabled,
            )}
            // className={cn(styles.gameButton, !data[robotImages[robotIndex]?.key] && styles.disabled)}
            onClick={() => gameCardClick('forward')}
          >
            →
          </button>
        ) : (
          <button
            key="forward"
            className={cn(
              styles.gameButton,
              !data[metaphorSentences[metaphorIndex]?.key] && styles.disabled,
            )}
            // className={cn(styles.gameButton, !data[robotImages[robotIndex]?.key] && styles.disabled )}
            onClick={() => gameCardClick('forward')}
          >
            Submit
          </button>
        )}
      </div>
    </Card>,
    <SillyQuestionPage
      key={6}
      onFinish={incrementElement}
      progressProp={100}
    />,
    <Card key={5} className={styles.resultPage} defaultButtons={false}>
      <h2>All Done!</h2>
      <p>You have successfully saved the day! Here is how you did:</p>
      <div className={styles.resultPageContent}>
        {Object.entries(data).map((el) => {
          return (
            <div className={styles.robotGameContainer}>
              <h4 className={styles.metaphorHeader1}>{el[0]}</h4>
              <div className={styles.robotGameWrapper}>
                <div
                  className={cn(
                    styles.metaphorWrapper,
                    el[1][0].selected && styles.selected,
                  )}
                >
                  <img
                    className={styles.metaphorImage}
                    src={el[1][0].photo.toString()}
                    alt="robot"
                  />
                </div>
                <div
                  className={cn(
                    styles.metaphorWrapper,
                    el[1][1].selected && styles.selected,
                  )}
                >
                  <img
                    className={styles.metaphorImage}
                    src={el[1][1].photo.toString()}
                    alt="robot"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div
        className={cn(styles.buttonSection, 'flex', 'justify-evenly', 'gap-20')}
      >
        <Button onClick={finish}>Home</Button>
        <Button
          onClick={() => {
            decrementElement();
            setRobotIndex(0);
            setData({});
          }}
        >
          Play Again
        </Button>
      </div>
    </Card>,
  ];
  return <div className="robotsGame">{elements[currentElementIndex]}</div>;
};

export default Metaphors;
