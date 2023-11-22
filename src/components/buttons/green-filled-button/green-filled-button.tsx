import './green-filled-button.css';
import { Raleway } from 'next/font/google';
import Button from '../button';
import ButtonProps from '../button.types';

const raleway = Raleway({ subsets: ['latin'] });

const GreenFilledButton: React.FC<ButtonProps> = ({
  children,
  className,
  link = '#',
  type,
}) => {
  return (
    <Button
      className={`GreenFilledButton ${className} ${raleway.className}`}
      link={link}
      type={type}
    >
      {children}
    </Button>
  );
};

export default GreenFilledButton;
