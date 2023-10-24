import React from 'react';
import SmallGameCard from '@/components/ui/SmallGameCard';
import { Games } from '@/components/ui/SmallGameCard';
import { Roboto_Slab, Raleway } from 'next/font/google';
import Link from 'next/link';

const roboto_slab = Roboto_Slab({ subsets: ['latin'] });

function HomePageTwo() {
  return (
    <section className="h-screen bg-cream flex flex-col">
      <div className="flex justify-center h-1/3 relative">
        <div className="bg-techmetrica-dark-red h-fit w-1/3 p-8  -skew-x-12 absolute top-8  m-auto ">
          <p className="flex ml-auto mr-auto justify-center skew-x-12 text-2xl">
            Pick A Game to Get Started
          </p>
        </div>
        <div className="bg-techmetrica-red h-fit w-1/3 p-8 mt-5 -skew-x-12 inset-x-2 relative">
          <p
            className={`flex ml-auto mr-auto justify-center skew-x-12 text-2xl font-bold `}
          >
            Pick A Game to Get Started
          </p>
        </div>
      </div>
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
