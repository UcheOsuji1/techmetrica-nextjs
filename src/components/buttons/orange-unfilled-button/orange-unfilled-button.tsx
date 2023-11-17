import './orange-unfilled-button.css';
import { Raleway } from 'next/font/google';
import Button from '../button'

const raleway = Raleway({ subsets: ['latin'] });

export default function OrangeUnfilledButton({ children="", className = '', link = '#' }) {
    return (
        <Button className={`OrangeUnfilledButton ${className} ${raleway.className}`} link={link}>
            {children}
        </Button>
    )
}
