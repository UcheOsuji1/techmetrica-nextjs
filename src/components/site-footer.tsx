import { siteConfig } from '@/config/site';
import FAQ from './faq-accordion';

export function SiteFooter() {
  return (
    <footer className=" py-6 md:px-8 md:py-0">
      <div className="container flex flex-col items-center justify-center gap-4 md:h-24 md:flex-row">
        <p className="text-center text-sm leading-loose text-secondary-foreground md:text-left">
          &copy; {new Date().getFullYear()} Techmetrica. All rights reserved.
          Built by{' '}
          <a
            href="https://nyvia.io"
            target="_blank"
            rel="noreferrer"
            className="font-medium italic underline underline-offset-4"
          >
            Nyvia Projects
          </a>
          . The documentation is available on{' '}
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noreferrer"
            className="font-medium underline underline-offset-4"
          >
            GitHub
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
