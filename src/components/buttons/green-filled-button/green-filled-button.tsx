import "./green-filled-button.css";
import { Raleway } from 'next/font/google';
import Button from '../button'

const raleway = Raleway({ subsets: ['latin'] });

export default function GreenFilledButton({ children="", className = "", link='#' }) {
    return (
        <Button className={`GreenFilledButton ${className} ${raleway.className}`} link={link}>
            {children}
        </Button>
    )
}