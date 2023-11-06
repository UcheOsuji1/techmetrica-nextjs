import './home-page-two.css';
import React, { useMemo, useState } from 'react';
import GameCard from '@/components/game-card/game-card';
import { Games, Sizes } from '@/components/game-card/game-card';
import Link from 'next/link';
import SkewedTitle from '@/components/skewed-title/skewed-title';
import { FONT_SIZES } from '@/components/skewed-title/skewed-title';

interface HomePageTwoProps {
  loggedIn: boolean;
}

function HomePageTwo({ loggedIn = false }: HomePageTwoProps) {
  return (
    <section className="HomePageTwo bg-cream flex flex-col">
      <SkewedTitle
        className="HomePageTwo__title"
        text={
          loggedIn == false ? 'Pick A Game to Get Started' : "Jump Back In"
        }
        bg_color="techmetrica-dark-red"
        fg_color="techmetrica-red"
        font_size={FONT_SIZES.LARGE}
      />
      <div className="HomePageTwo__game-area">
        <Link href={'/'}>
          <GameCard
            src={`/images/${Games.TRYBUY}.png`}
            alt={Games.TRYBUY}
            size={Sizes.SMALL}
          />
        </Link>
        <Link href={'/'}>
          <GameCard
            src={`/images/${Games.SENSIBOT}.png`}
            alt={Games.SENSIBOT}
            size={Sizes.SMALL}
          />
        </Link>
        <Link href={'/drone-game'}>
          <GameCard
            src={`/images/${Games.DRONES}.png`}
            alt={Games.DRONES}
            size={Sizes.SMALL}
          />
        </Link>
      </div>
    </section>
  );
}

export default HomePageTwo;
