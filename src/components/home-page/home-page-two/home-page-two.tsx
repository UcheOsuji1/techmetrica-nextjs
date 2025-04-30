'use client';

import './home-page-two.css';
import React, { useMemo, useState } from 'react';
import GameCard from '@/components/game-card/game-card';
import { Games, Sizes } from '@/components/game-card/game-card';
import Link from 'next/link';
import SkewedTitle from '@/components/skewed-title/skewed-title';
import { FONT_SIZES } from '@/components/skewed-title/skewed-title';
import { useAuth } from '../../../hooks/AuthContext';
import { useSession } from 'next-auth/react';
function HomePageTwo() {
  const isLoggedIn = true;
  const { data: session, status } = useSession();
  return (
    <section className="HomePageTwo bg-cream flex flex-col">
      <SkewedTitle
        className="HomePageTwo__title"
        text={session ? 'Jump Back In' : 'Pick A Game to Get Started'}
        bg_color="techmetrica-dark-red"
        fg_color="techmetrica-red"
        font_size={FONT_SIZES.LARGE}
      />
      <div className="HomePageTwo__game-area">
        <Link href={'/trybuy-game'}>
          <GameCard
            src={`/images/${Games.TRYBUY}.png`}
            alt={Games.TRYBUY}
            size={Sizes.SMALL}
          />
        </Link>
        <Link href={'/robot-game'}>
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
        <Link href={'/secondGame'}>
          <GameCard
            src={`/images/ftop1.png`}
            alt={Games.DRONES}
            size={Sizes.SMALL}
          />
        </Link>
      </div>
    </section>
  );
}

export default HomePageTwo;
