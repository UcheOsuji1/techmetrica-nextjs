import "../button-styles.css"
import "./green-filled-button.css";
import Link from "next/link";
import { Raleway } from 'next/font/google';

const raleway = Raleway({ subsets: ['latin'] });

export default function GreenFilledButton({ className = "", text = "", link='/' }) {
    return (
        <Link href={link} className={`GreenFilledButton Button ${className} ${raleway.className}`}>
            <span>{text}</span>
        </Link>
    )
}