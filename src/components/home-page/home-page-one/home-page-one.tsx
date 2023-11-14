"use client"

import './home-page-one.css';
import SkewedTitle from '@/components/skewed-title/skewed-title';
import { FONT_SIZES } from '@/components/skewed-title/skewed-title';
import GameCard from '@/components/game-card/game-card';
import { Games, Sizes } from '@/components/game-card/game-card';
import Link from 'next/link';
import LoggedInLeft from './logged-in-left';
import GuestLeft from './guest-left';
import { useAuth } from '@/lib/contexts/AuthContext';

export default function HomePageOne() {
  const { isLoggedIn } = useAuth()

  return (
    <section className="HomePageOne">
      {isLoggedIn ?
        <LoggedInLeft />
        :
        <GuestLeft />
      }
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
