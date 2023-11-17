import "./green-filled-button.css";
import Link from "next/link";
import { Raleway } from 'next/font/google';

const raleway = Raleway({ subsets: ['latin'] });

export default function GreenFilledButton({ children="", className = "", link='/', type='' }) {
    return (
        <Link href={link} className={`GreenFilledButton ${className} ${raleway.className}`} type={type}>
            {children}
        </Link>
    )
}