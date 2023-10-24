import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface SmallGameCardProps {
  src: string;
  alt: Games;
}

export enum Games {
  TRYBUY = 'TryBuy',
  SENSIBOT = 'SensiBot',
  DRONES = 'DRONES',
}

function SmallGameCard({ src, alt }: SmallGameCardProps) {
  return (
    <Image
      className="hover:brightness-125 hover:translate-y-[-20px]"
      src={src}
      alt={alt}
      width={400}
      height={400}
    />
  );
}

export default SmallGameCard;
