import './home-page-one.css'
import { Raleway } from 'next/font/google';
import Star from './svg/star';
import ProgressBar from './svg/progress-bar';

const raleway = Raleway({ subsets: ['latin'] });

export default function LoggedInLeft() {
    return (
        <div className="HomePageOne__left-side">
            <h2 className={`left-side__heading ${raleway.className}`}>
                <span>Welcome Back,</span>
                {/* TODO: Display User's name */}
                {/* <span>{ }!</span>  */}
            </h2>
            <div className="left-side__text-area">
                <span className={`left-side__text ${raleway.className}`}>
                    Play games. Get feedback.
                </span>
                <span className={`left-side__text ${raleway.className}`}>
                    Learn about yourself.
                </span>
            </div>
            <div className="logged-in-left__progress-bar">
                <ProgressBar />
                <div className="logged-in-left__stars">
                    <Star className='logged-in-left__star' filled={true} />
                    <Star className='logged-in-left__star' />
                    <Star className='logged-in-left__star' />
                </div>
            </div>
            <span className={`left-side__subtext ${raleway.className} text-[20px] leading-[28px]`}>
                Play more games to increase your level!
            </span>
      </div>
    )
}