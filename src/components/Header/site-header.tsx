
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

const black_semibold_break = 'text-black font-semibold break-words'
const nav_link = `${black_semibold_break} text-x1 ${raleway.className}`
const signup = ` text-center text-red-600 font-semibold break-words ${raleway.className}`

export function SiteHeader() {
  return (
    <header className="supports-backdrop-blur:bg-background/60 sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
      <nav className="bg-white-500 p-4">
        <div className="container mx-auto flex items-stretch justify-between">
          <div className="text-black font-bold text-xl">
            <Link href="/">
              <span className={`text-5xl ${black_semibold_break} ${roboto_slab.className}`}>TECHMETRICA</span>
            </Link>
          </div>
          <div className="space-x-4 flex">
            <Link href="/play-games" className="navlink">
              <span className={`${nav_link}`}>Play Games</span>
            </Link>
            <Link href="/about-us" className="navlink">
              <span className={`${nav_link}`}>About Us</span>
            </Link>
            <Link href="/contact" className="navlink">
              <span className={`${nav_link}`}>Contact</span>
            </Link>   
          </div>
          <div className="flex justify-center items-stretch gap-x-4">
            <Link href="/sign-in" className="navlink">
              <span className={`${nav_link}`}>Sign In</span>
            </Link>
            <Link href="/sign-up" className="signup">
                <div className="px-4 py-3">
                  <span className={signup}>Sign Up</span>
                </div>
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
