import { useState, useEffect, useRef } from 'react';

function Timer({ startOnLoad, resetOnClick }) {
  //--now accepting props from page.tsx
  const [isOn, setOn] = useState(false); //isOn is assigned the current state, setOn is assigned a function that returns the updated state
  const [elapsedTime, setElapsedTime] = useState(0);
  const intervalIdRef = useRef(null); //-intervalIdRef = current = null.
  const startTimeRef = useRef(0); //- startTimeRef = this is to get the current time using a reference

  useEffect(() => {
    if (startOnLoad) {
      //--if startOnLoad is true, that means both images have loaded
      start();
    }
  }, [startOnLoad]); //--prop

  useEffect(() => {
    if (resetOnClick) {
      reset();
    }
  }, [resetOnClick]); //prop

  // useEffect(() => {
  //   if (formatAfterReset) {
  //     formatTime();
  //   }
  // });

  useEffect(() => {
    //useEffect method so the code can run every time a render happens (when the component's state changes)
    if (isOn) {
      intervalIdRef.current = setInterval(() => {
        setElapsedTime(Date.now() - startTimeRef.current); //-- after every 10 ms, this code will run
      }, 10);
    }

    return () => {
      clearInterval(intervalIdRef.current);
    };
  }, [isOn]); //-- the useEffect method will run when specifically isOn is changed.

  function start() {
    //function to start the stopwatch
    setOn(true);
    startTimeRef.current = Date.now() - elapsedTime; //Date.now() returns the date and time right now in milliseconds.
  }

  function stop() {
    setOn(false);
  }

  function reset() {
    setElapsedTime(0);
    setOn(false);
  }

  function formatTime() {
    let hours = Math.floor(elapsedTime / (1000 * 60 * 60)); //convert the elapsedTime milliseconds into hours
    let minutes = Math.floor((elapsedTime / (1000 * 60)) % 60); //convert the elapsedTime milliseconds into minutes
    let seconds = Math.floor((elapsedTime / 1000) % 60); //convert the elapsedTime milliseconds into seconds
    let milliseconds = Math.floor((elapsedTime % 1000) / 10); //convert the elapsedTime milliseconds into milliseconds. This will display 4 digits. Divide this answer by 10 to display 2 digits.

    let paddedHours = String(hours).padStart(2, '0'); //-- hours is turned into a string, and with the padStart method, two 0 characters are added before the string.
    let paddedMinutes = String(minutes).padStart(2, '0'); //--
    let paddedSeconds = String(seconds).padStart(2, '0'); //--
    let paddedMilliseconds = String(milliseconds).padStart(2, '0'); //--

    return `${paddedMinutes}:${paddedSeconds}:${paddedMilliseconds}`; //-- what are backticks?
  }

  // className will be used as a reference for CSS styling
  // here formatTime() JS function was embedded in the JSX.
  return (
    <div className="stopWatch">
      <div className="display">{formatTime()}</div>
    </div>
  );
}
export default Timer;
