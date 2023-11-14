import { siteConfig } from '@/config/site';
import FAQ from '../faq-accordion/faq-accordion';
import Link from 'next/link';
import { TwitterLogoIcon, LinkedInLogoIcon } from '@radix-ui/react-icons';
import { Facebook } from 'lucide-react';

export function SiteFooter() {
  return (
    <footer className="py-4 px-[120px] md:py-0 h-[112px] bg-footer-bg text-black">
      <div className="flex flex-row justify-between h-full">
        <div className="flex flex-col justify-around h-full">
          <p> Email: info@techmetrica.org </p>
          <p> 2023 Techmetrica. All rights reserved. </p>
        </div>
        <div className="flex flex-col justify-around h-full">
          <div className="flex flex-row text-2xl">
            <p className="m-auto">Follow us:</p>
            <Link
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center"
            >
              <TwitterLogoIcon className="w-6 h-6 m-2 fill-current" />
            </Link>
            <Link
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center"
            >
              <LinkedInLogoIcon className="w-6 h-6 m-2 fill-current" />
            </Link>
            <Link
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center"
            >
              <Facebook className="w-6 h-6 m-2 fill-current" />
            </Link>
          </div>
          <p className="flex justify-end"> Leave feedback-Legal</p>
        </div>
      </div>
    </footer>
  );
}
