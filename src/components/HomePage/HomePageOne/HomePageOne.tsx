import './HomePageOne.css';
import SignupButton from '@/components/Buttons/SignupButton/SignupButton';
import GreenFilledButton from '@/components/Buttons/GreenFilledButton/GreenFilledButton';
import { Raleway } from 'next/font/google';

const raleway = Raleway({ subsets: ['latin'] });

export default function HomePageOne() {
  return (
    <section className="HomePageOne">
      <div className="HomePageOne__left-side">
        <h2 className={`left-side__heading ${raleway.className}`}>
          <span>Dial up with</span>
          <span>Techmetrica</span>
        </h2>
        <div className="left-side__text-area">
          <span className={`left-side__text ${raleway.className}`}>Play games. Get feedback.</span>
          <span className={`left-side__text ${raleway.className}`}>Learn about yourself.</span>
        </div>
        <div className="left-side__buttons">
          <SignupButton className="left-side__button" />
          <GreenFilledButton className="left-side__button" text="Start Playing" />
        </div>
        <span className={`left-side__subtext ${raleway.className}`}>Sign up for quicker gameplay!</span>
      </div>
      <div className="HomePageOne__right-side">
        <h2 className="right-side__heading"></h2>
        {/* TODO: Add BigCard Component */}
      </div>
    </section>
  );
}
