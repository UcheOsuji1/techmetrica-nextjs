'use client';

import styles from './robot-game.module.css';
import { cn } from '@/lib/utils';
import { map } from 'zod';
import { NoStrike, NoStrikeSmall } from './assets/images';
import { FC, useCallback, useEffect, useRef, useState } from 'react';
import robotImages from './assets/robots.ts';
import ConsentFormPage from './consent-form-page/consent-form-page';
import ProfilePage from './profile-page/profile-page';
import Card from './Card/Card';
import SillyQuestionPage from './Survey-page/sillyquestionpage'; // Make sure the file name and path are correct
import ProgressBar from './ProgressBar/ProgressBar'; //==
import { useSession } from 'next-auth/react';
import { Button } from '@/components/ui/button';

// import { useNavigate } from 'react-router-dom';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import OrangeButton from './orange-button/orange-button';

import Timer from '@/components/clickTimer/clickTimer';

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

const Robots: any = ({ onFinish = (finalData: FinalData) => {} }) => {
  //   const navigate = useNavigate();
  const router = useRouter();
  const [currentElementIndex, setCurrentElementIndex] = useState(0);
  const { data: session } = useSession();

  const [data, setData] = useState<robotState>({}); //
  const [robotIndex, setRobotIndex] = useState<number>(0); //
  const [progress, setProgress] = useState(0); //==

  //----------//
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [loadedCount, setLoadedCount] = useState(0);

  const [timer, setTimer] = useState(60);

  const whenImgLoads = () => {
    setLoadedCount((currentCount) => {
      const updatedCount = currentCount + 1;
      if (updatedCount === 2) {
        setImagesLoaded(true);
      }
      return updatedCount;
    });
  };
  //everytime data changes, new pair of images
  useEffect(() => {
    if (data[robotImages[robotIndex]?.key]) {
      gameCardClick('forward');
    }
  }, [data]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prevTimer) => {
        if (prevTimer > 0) {
          return prevTimer - 1;
        } else {
          gameCardClick('forward');
          // Reset timer for the next question
          return 60;
        }
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  //this updates the robotIndex once it has been selected and the forward button has been pressed.
  const gameCardClick = (option: string) => {
    if (option === 'forward') {
      if (
        //
        robotIndex + 1 >= robotImages.length &&
        data[robotImages[robotIndex]?.key]
      ) {
        incrementElement();
        return;
      }
      if (data[robotImages[robotIndex]?.key]) {
        setProgress(progress + (1 / robotImages.length) * 100); //==
        console.log(
          'progress bar is incrementing by ' + 1 / robotImages.length,
        ); //==
        setRobotIndex((prev) => prev + 1);

        setLoadedCount(0); //ADDED, should've been in the merge
        setImagesLoaded(false); //ADDED, shouldve been in the merge
      }
    } else {
      if (!robotIndex) return;
      setProgress(progress - 1 / robotImages.length); //==
      console.log('progress bar is decrementing by ' + 1 / robotImages.length); //==
      setRobotIndex((prev) => prev - 1); //--go back to the previous pair of robot images.
    }
  };

  const finish = async () => {
    onFinish({
      data: data as any,
    });
    const response = await fetch('/api/robotEmotions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: session?.user?.email,
        gameId: 3,
        round: 1,
        resultData: data,
      }),
    });
    router.push('/');
  };

  const decrementElement = () => {
    if (currentElementIndex <= 0) return;
    let currIndex = currentElementIndex;
    setCurrentElementIndex((current) => {
      //--Since this is a state setter method, setReact automatically passes currentElementIndex as an argument within the parameter, current.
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

  function capitalizeFirstLetter(str: String) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  const handleClickRobot = (index: number) => {
    const name = robotImages[robotIndex].key;
  
    setData((state) => ({
      ...state,
      [name]: robotImages[robotIndex].data.map((photo, i) => ({
        selected: index === i,
        photo: photo,
      })),
    }));
  
    // Add delay before moving to next robot
    setTimeout(() => {
      gameCardClick('forward');
    }, 2500); // 2.5 seconds = 2500ms
  };

  const checkIsSelected = (index: number) => {
    const name = robotImages[robotIndex].key;
    const selectedPic = data[name]?.find((item) => item.selected)?.photo;
    if (selectedPic === robotImages[robotIndex].data[index]) return true;
    return false;
  };

  const elements = [
    //this is an array of markup/components. Each index represents a different page.
    <ConsentFormPage key={0} onConsentButtonClick={incrementElement} />, //first page
    // pictures
    <Card key={4} className={styles.gameCard} defaultButtons={false}>
      {/* //-- Marco timer component */}
      {/* //-- <Timer /> */}
      <ProgressBar progressProp={progress} /> {/* //== */}
      <h4 className={styles.upperHeader}>
        Look at the emotion below. Which robot makes you feel that emotion more?{' '}
        {/* interesting */}
      </h4>
      <h3 className={styles.robotHeader}>
        {/* //issue here later on, when i finish last robot image question. */}
        {/* HERE */}
        {/* robotIndex is {robotIndex} */}
        {capitalizeFirstLetter(robotImages[robotIndex]?.key)}
      </h3>
      <div className={styles.robotGameContainer}>
        <div className={styles.robotGameWrapper}>
          <div
            className={cn(
              styles.robotWrapper,
              checkIsSelected(0) && styles.selected,
            )}
            onClick={() => handleClickRobot(0)}
          >
            {/* //-- The img elements below each represent each of the robot image choices for the game */}
            {/* //-- This is the code where the images are loaded */}
            <img
              onLoad={whenImgLoads} //--
              onClick={
                () => handleClickRobot(0)
                //gameCardClick('forward');
              }
              className={styles.robot}
              src={robotImages[robotIndex].data[0].toString()}
              alt="robot"
            />
          </div>
          <div
            className={cn(
              styles.robotWrapper,
              checkIsSelected(1) && styles.selected,
            )}
            onClick={() => handleClickRobot(1)}
          >
            <img
              onLoad={whenImgLoads} //--
              onClick={
                () => handleClickRobot(1)
                //gameCardClick('forward'); //this increments robotIndex by 1
              }
              className={styles.robot}
              src={robotImages[robotIndex].data[1].toString()} //here the new updated robot image should display based on robotIndex incrementation
              alt="robot"
            />
          </div>
        </div>
      </div>
      {/* here is timer component*/}
      {/* //-- Marco timer component */}
      <Timer imagesLoadedProp={imagesLoaded} />{' '}
      {/*Timer nested within the Card component*/}
      {/* //++ */}
      {/*buttons*/}
      {/* <div className="buttonSection flex justify-between m-5">
        <button
          key="backward"
          className={cn(styles.gameButton, robotIndex === 0 && styles.disabled)}
          onClick={() => gameCardClick('backward')}
        >
          ←
        </button>
        {robotIndex + 1 < robotImages.length ? (
          <button
            key="forward"
            className={cn(
              styles.gameButton,
              !data[robotImages[robotIndex]?.key] && styles.disabled,
            )}
            onClick={() => gameCardClick('forward')}
          >
            →
          </button>
        ) : (
          <button
            key="forward"
            className={cn(
              styles.gameButton,
              !data[robotImages[robotIndex]?.key] && styles.disabled,
            )}
            onClick={() => gameCardClick('forward')}
          >
            Submit
          </button>
        )}
      </div> */}
    </Card>,
    <SillyQuestionPage
      key={6}
      onFinish={incrementElement}
      progressProp={100}
    />,
    <Card key={5} className={styles.resultPage} defaultButtons={false}>
      <h2>All Done!</h2>
      <p>You have successfully saved the day! Here is how you did:</p>
      <ProfilePage data={data} />
      <div className={styles.resultPageContent}>
        {Object.entries(data).map((el) => {
          return (
            <div className={styles.robotGameContainer}>
              <h4 className={styles.robotHeader}>{el[0]}</h4>
              <div className={styles.robotGameWrapper}>
                <div
                  className={cn(
                    styles.robotWrapper,
                    el[1][0].selected && styles.selected,
                  )}
                >
                  <img
                    className={styles.robot}
                    src={el[1][0].photo.toString()}
                    alt="robot"
                  />
                </div>
                <div
                  className={cn(
                    styles.robotWrapper,
                    el[1][1].selected && styles.selected,
                  )}
                >
                  <img
                    className={styles.robot}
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

export default Robots;
