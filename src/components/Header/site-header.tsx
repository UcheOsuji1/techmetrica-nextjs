
// import { siteConfig } from '@/config/site';
// import { cn } from '@/lib/utils';
// import { CommandMenu } from '@/components/command-menu';
// import { Icons } from '@/components/icons';
// import { MainNav } from '@/components/main-nav';
// import { MobileNav } from '@/components/mobile-nav';
// import { ModeToggle } from '@/components/mode-toggle';
// import { buttonVariants } from '@/components/ui/button';

import "./header.css"
import Link from 'next/link';
import { Roboto_Slab, Raleway } from 'next/font/google'

const roboto_slab = Roboto_Slab({ subsets: ['latin'] })
const raleway = Raleway({ subsets: ['latin'] })

const nav_link_font = `${raleway.className}`
const signup_font = `${raleway.className}`

export function SiteHeader() {
  return (
    <header className="supports-backdrop-blur:bg-background/60 sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
      <nav className="bg-white-500 p-4">
        <div className="container mx-auto flex justify-between">
          <Link className="logo" href="/">
            <span className={`${roboto_slab.className}`}>TECHMETRICA</span>
          </Link>
          <div className="navlinks">
            <Link href="/play-games" className="navlinks__link">
              <span className={`${nav_link_font}`}>Play Games</span>
            </Link>
            <Link href="/about-us" className="navlinks__link">
              <span className={`${nav_link_font}`}>About Us</span>
            </Link>
            <Link href="/contact" className="navlinks__link">
              <span className={`${nav_link_font}`}>Contact</span>
            </Link>   
            <Link href="/sign-in" className="navlinks__link">
              <span className={`${nav_link_font}`}>Sign In</span>
            </Link>
            <Link href="/sign-up" className={`signup ${signup_font}`}>
                <span>Sign Up</span>
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
