import './orange-unfilled-button.css';
import Link from 'next/link';
import { Raleway } from 'next/font/google';

const raleway = Raleway({ subsets: ['latin'] });

export default function OrangeUnfilledButton({ children="", className = '', link = '/' }) {
  return (
    <Link href={link}className={`OrangeUnfilledButton ${className} ${raleway.className}`}>
      {children}
    </Link>
  );
}
