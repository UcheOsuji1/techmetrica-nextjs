
// import { siteConfig } from '@/config/site';
// import { cn } from '@/lib/utils';
// import { CommandMenu } from '@/components/command-menu';
// import { Icons } from '@/components/icons';
// import { MainNav } from '@/components/main-nav';
// import { MobileNav } from '@/components/mobile-nav';
// import { ModeToggle } from '@/components/mode-toggle';
// import { buttonVariants } from '@/components/ui/button';

// import "./Site-Header.css";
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
        <div className="container mx-auto flex items-center justify-between">
          <div className="text-black font-bold text-xl">
            <Link href="/">
              <span className={`text-5xl ${black_semibold_break} ${roboto_slab.className}`}>TECHMETRICA</span>
            </Link>
          </div>
            <div className="space-x-4">
              <Link href="/play-games">
                <span className={`${nav_link}`}>Play Games</span>
              </Link>
              <Link href="/about-us">
                <span className={`${nav_link}`}>About Us</span>
              </Link>
              <Link href="/contact">
                <span className={`${nav_link}`}>Contact</span>
              </Link>
            </div>
            <div className="flex justify-center items-center gap-x-4">
              <Link href="/sign-in">
                <span className={`${nav_link}`}>Sign In</span>
              </Link>
              <Link href="/sign-up">
              <div className="signup-container relative">
                  <div className="signup px-4 py-3 border-4 border-red-600 z-1">
                    <span className={signup}>Sign Up</span>
                  </div>
                  <div className="signup-bg h-full w-full relative z-0"></div>
                </div>
              </Link>
            </div>
        </div>
      </nav>
    </header>
  );
}
