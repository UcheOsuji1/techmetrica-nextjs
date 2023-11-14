import "../button-styles.css";
import "./signup-button.css";
import Link from 'next/link';
import { Raleway } from 'next/font/google';

const raleway = Raleway({ subsets: ['latin'] });

export default function SignupButton({ className="" }) {
    return (
        <Link href="/sign-up" className={`SignupButton Button ${className} ${raleway.className}`}>
            <span>Sign Up</span>
        </Link>
    )
}