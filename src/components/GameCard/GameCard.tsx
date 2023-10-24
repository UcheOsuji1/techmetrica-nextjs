import React from 'react';
import Image from 'next/image';

interface GameCardProps {
  src: string;
  alt: Games;
  size: keyof typeof SIZES;
}

export enum Games {
  TRYBUY = 'TryBuy',
  SENSIBOT = 'SensiBot',
  DRONES = 'DRONES',
}

export enum Sizes {
  SMALL = 'SMALL',
  MEDIUM = 'MEDIUM',
  LARGE = 'LARGE'
}

interface SizeConfig {
  width: number;
  height: number;
}

const Small: SizeConfig = {
  width: 400,
  height: 400
}

const Medium: SizeConfig = {
  width: 600,
  height: 600
}

const Large: SizeConfig = {
  width: 800,
  height: 800
}

const SIZES = {
  SMALL: Small,
  MEDIUM: Medium,
  LARGE: Large
}



export default function GameCard({ src, alt, size }: GameCardProps) {

  const selectedSize = SIZES[size]
  if (!selectedSize) throw new Error(`Invalid size: ${size}`)
  
  return (
    <Image
      className="hover:brightness-125 hover:translate-y-[-20px]"
      src={src}
      alt={alt}
      width={selectedSize.width}
      height={selectedSize.height}
    />
  );
}
