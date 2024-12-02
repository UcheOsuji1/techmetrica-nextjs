'use client';

import './header.css';
import Link from 'next/link';
import { Roboto_Slab, Raleway } from 'next/font/google';
import OrangeUnfilledButton from '../buttons/orange-unfilled-button/orange-unfilled-button';
import { useAuth } from '../../hooks/AuthContext';
import ProfilePicture from './profile-picture/profile-picture';
import { useSession } from 'next-auth/react';
const roboto_slab = Roboto_Slab({ subsets: ['latin'] });
const raleway = Raleway({ subsets: ['latin'] });
const nav_link_font = `${raleway.className}`;

export function Header() {
  let isLoggedIn = false;
  const { data: session, status } = useSession();
  return (
    <header>
      <nav className="header bg-white-500 py-4 px-[120px]">
        <div className="mx-auto flex justify-between">
          <Link className="logo" href="/">
            <h1 className={`${roboto_slab.className}`}>TECHMETRICA</h1>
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
            {session ? (
              <ProfilePicture />
            ) : (
              <>
                <Link href="/api/auth/signin" className="navlinks__link">
                  <span className={`${nav_link_font}`}>Sign In</span>
                </Link>
                <OrangeUnfilledButton link="/api/auth/signin">
                  Sign Up
                </OrangeUnfilledButton>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
