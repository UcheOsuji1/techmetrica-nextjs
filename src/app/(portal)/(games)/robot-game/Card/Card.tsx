import { Button } from '@/components/ui/button';
import ProgressBar from '../ProgressBar/ProgressBar'; //import Title from '../Title/Title';
import './Card.css';
import { FC, useEffect, useState } from 'react';

interface Card {
  children?: React.ReactNode;
  className?: string;
  defaultButtons?: boolean;
  nextButton?: boolean;
  onNextClick?: () => void;
  prevButton?: boolean;
  onPrevClick?: () => void;
  onFinish?: (...args: any[]) => any;
}

const Card: FC<Card> = ({
  children,
  className = undefined,
  defaultButtons = true,
  nextButton = true,
  onNextClick = () => {},
  prevButton = true,
  onPrevClick = () => {},
  onFinish = () => {},
}) => {
  const [buttons, setButtons] = useState<any[]>([]);
  const [data, setData] = useState({});

  const handleClick = (caller: string, onClickFunc: any) => {
    const newData = {
      pressed: caller,
    };
    setData(newData);
    onFinish(newData);
    onClickFunc();
  };

  return (
    <div className={`Card ${className !== undefined ? className : ''}`.trim()}>
      {/* <ProgressBar /> / //== */}
      <div className="card-content">{children}</div>
      <div className={`card-button-section ${defaultButtons ? '' : 'hidden'}`}>
        <Button
          key={1}
          className={`${prevButton ? '' : 'invisible'}`}
          onClick={() => {
            handleClick('previous', onPrevClick);
          }}
        >
          Previous
        </Button>
        <Button
          key={2}
          className={`${nextButton ? '' : 'invisible'}`}
          onClick={() => {
            handleClick('next', onNextClick);
          }}
        >
          Next
        </Button>
      </div>
    </div>
  );
};

export default Card;
