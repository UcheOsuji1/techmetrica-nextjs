import './orange-unfilled-button.css';
import { Raleway } from 'next/font/google';
import Button from '../button';
import ButtonProps from '../button.types';

const raleway = Raleway({ subsets: ['latin'] });

const OrangeUnfilledButton: React.FC<ButtonProps> = ({
  children,
  className,
  link = '#',
  type,
}) => {
  return (
    <Button
      className={`OrangeUnfilledButton ${className} ${raleway.className}`}
      link={link}
      type={type}
    >
      {children}
    </Button>
  );
};

export default OrangeUnfilledButton;
