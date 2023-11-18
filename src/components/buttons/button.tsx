import Link from 'next/link';
import ButtonProps from './button.types';
import { Button as NextButton } from '@/components/ui/button';

const Button: React.FC<ButtonProps> = ({
  children,
  className,
  link = '#',
  type = undefined,
}) => {
  return (
    <>
      {type === undefined ?
        <Link href={link} className={`Button ${className}`} passHref>
          {children}
        </Link>
        :
        <button type={type} className={`Button ${className}`}>
          {children}
        </button>
      }
    </>
  );
};

export default Button;
