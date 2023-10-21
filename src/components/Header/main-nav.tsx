'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';

import { cn } from '@/lib/utils';

export function MainNav() {
  return (
    <div className="mr-4 hidden md:flex">
      <Link href="/" className="mr-6">
        <Image
          className="relative"
          src="/assets/images/Techmetrica.svg"
          alt="Techmetrica Logo"
          width={64}
          height={64}
          priority
        />
      </Link>
      <nav className="flex items-center space-x-6 text-sm">
        <Link
          href="/games"
          className={
            (cn('transition-colors hover:text-foreground/80'),
            'text-xl font-bold')
          }
        >
          Play Games
        </Link>
        <Link
          href="/about"
          className={cn('transition-colors hover:text-foreground/80')}
        >
          Learn More
        </Link>
        <Link
          href="/people"
          className={cn('transition-colors hover:text-foreground/80')}
        >
          People
        </Link>
        <Link
          href="/connect"
          className={cn('transition-colors hover:text-foreground/80')}
        >
          Connect
        </Link>
      </nav>
    </div>
  );
}
