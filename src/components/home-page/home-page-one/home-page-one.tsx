import './home-page-one.css';
import SignupButton from '@/components/buttons/signup-button/signup-button';
import GreenFilledButton from '@/components/buttons/green-filled-button/green-filled-button';
import { Raleway } from 'next/font/google';
import SkewedTitle from '@/components/skewed-title/skewed-title';
import { FONT_SIZES } from '@/components/skewed-title/skewed-title';
import GameCard from '@/components/game-card/game-card';
import { Games, Sizes } from '@/components/game-card/game-card';
import Link from 'next/link';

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
          <span className={`left-side__text ${raleway.className}`}>
            Play games. Get feedback.
          </span>
          <span className={`left-side__text ${raleway.className}`}>
            Learn about yourself.
          </span>
        </div>
        <div className="left-side__buttons">
          <SignupButton className="left-side__button" />
          <GreenFilledButton
            className="left-side__button"
            text="Start Playing"
          />
        </div>
        <span className={`left-side__subtext ${raleway.className}`}>
          Sign up for quicker gameplay!
        </span>
      </div>
      <div className="HomePageOne__right-side">
        <SkewedTitle
          className="right-side__title"
          text="Featured Game"
          fg_color="techmetrica-green"
          bg_color="techmetrica-dark-green"
          font_size={FONT_SIZES.MEDIUM}
        />
        <Link href="/">
          <GameCard
            src={`/images/${Games.TRYBUY}.png`}
            alt={Games.TRYBUY}
            size={Sizes.MEDIUM}
          />
        </Link>
      </div>
    </section>
  );
}
