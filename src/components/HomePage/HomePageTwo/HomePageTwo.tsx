import "./HomePageTwo.css"
import React from 'react';
import SmallGameCard from '@/components/SmallGameCard.tsx/SmallGameCard';
import { FONT_SIZES } from "@/components/SkewedTitle/SkewedTitle";
import { Games } from '@/components/SmallGameCard.tsx/SmallGameCard';
import Link from 'next/link';
import SkewedTitle from '@/components/SkewedTitle/SkewedTitle';

function HomePageTwo() {
  return (
    <section className="HomePageTwo bg-cream flex flex-col">
      <SkewedTitle
        className="HomePageTwo__title"
        text="Pick A Game to Get Started"
        bg_color='bg-techmetrica-dark-red'
        fg_color='bg-techmetrica-red'
        font_size={FONT_SIZES.LARGE}
      />
      <div className="flex flex-row justify-evenly w-full">
        <Link href={'/'}>
          <SmallGameCard
            src={`/images/${Games.TRYBUY}.png`}
            alt={Games.TRYBUY}
          />
        </Link>
        <Link href={'/'}>
          <SmallGameCard
            src={`/images/${Games.SENSIBOT}.png`}
            alt={Games.SENSIBOT}
          />
        </Link>
        <Link href={'/drone-game'}>
          <SmallGameCard
            src={`/images/${Games.DRONES}.png`}
            alt={Games.DRONES}
          />
        </Link>
      </div>
    </section>
  );
}

export default HomePageTwo;
