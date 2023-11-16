import './home-page-one.css';
import OrangeUnfilledButton from '@/components/buttons/orange-unfilled-button/orange-unfilled-button';
import GreenFilledButton from '@/components/buttons/green-filled-button/green-filled-button';
import { Raleway } from 'next/font/google';

const raleway = Raleway({ subsets: ['latin'] });

export default function GuestLeft() {
  return (
    <div className="HomePageOne__left-side">
      <h2 className={`left-side__heading ${raleway.className}`}>
        <span>Dial up with</span>
        <span>Techmetrica</span>
      </h2>
      <div className="left-side__text-area">
        <span className={`left-side__text ${raleway.className}`}>
          Play games. Get feedback.
        </span>
        <span className={`left-side__text ${raleway.className}`}>
          Learn about yourself.
        </span>
      </div>
      <div className="guest-left__buttons">
        <OrangeUnfilledButton className="left-side__button" link='/sign-up'>Sign Up</OrangeUnfilledButton>
        <GreenFilledButton className="left-side__button">Start Playing</GreenFilledButton>
      </div>
      <span
        className={`left-side__subtext ${raleway.className} text-[16px] leading-[22.4px]`}
      >
        Sign up for quicker gameplay!
      </span>
    </div>
  );
}
