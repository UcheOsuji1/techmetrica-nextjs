import Link from "next/link";
import "./GreenFilledButton.css";
import { Raleway } from 'next/font/google';

const raleway = Raleway({ subsets: ['latin'] });

export default function GreenFilledButton({ className = "", text = "", link='' }) {
    return (
        <Link href={link} className={`GreenFilledButton ${className} ${raleway.className}`}>
            <span>{text}</span>
        </Link>
    )
}