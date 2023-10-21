'use client';

import * as React from 'react';
import Link, { LinkProps } from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

export function MobileNav() {
  const [open, setOpen] = React.useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          className="mr-2 px-0 hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 md:hidden"
        >
          <Image
            src="Techmetrica.svg"
            alt="logo"
            width={64}
            height={64}
            className="object-contain"
          />
          <span className="sr-only">Toggle Menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[400px] sm:w-[240px] text-base">
        <Link href="/">
          <Image
            className="relative"
            src="/assets/images/Techmetrica.svg"
            alt="Techmetrica Logo"
            width={64}
            height={64}
            priority
          />
        </Link>
        <Link href="/games" className="flex items-center mt-2">
          <span className="text-xl font-bold">Play Games</span>
        </Link>
        <Link href="/about" className="flex items-center my-2">
          <span className="">Learn More</span>
        </Link>
        <Link href="/people" className="flex items-center my-2">
          <span className="">People</span>
        </Link>
        <Link href="/connect" className="flex items-center my-2">
          <span className="">Connect</span>
        </Link>
      </SheetContent>
    </Sheet>
  );
}
