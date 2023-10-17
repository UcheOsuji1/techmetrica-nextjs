import { Icons } from '@/components/icons';
import {
  LinkedInLogoIcon,
  EnvelopeClosedIcon,
  TwitterLogoIcon,
  GitHubLogoIcon,
} from '@radix-ui/react-icons';
import Link from 'next/link';
import Image from 'next/image';

const Connect = () => {
  return (
    <div className="flex flex-col items-center justify-center w-full flex-1 px-20 text-center ">
      <Image
        src="Techmetrica.svg"
        alt="Techmetirca logo"
        width={200}
        height={200}
        className="rounded-full"
      />
      <h1>Contact Us</h1>
      <div className="flex mt-4">
        <Link
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center mr-4"
        >
          <GitHubLogoIcon className="w-6 h-6 mr-2" />
          GitHub
        </Link>
        <Link
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center mr-4"
        >
          <LinkedInLogoIcon className="w-6 h-6 mr-2" />
          LinkedIn
        </Link>
        <Link
          href="https://twitter.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center mr-4"
        >
          <TwitterLogoIcon className="w-6 h-6 mr-2" />
          Twitter
        </Link>
        <Link
          href="mailto:techmetrica@proton.me"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center mr-4"
        >
          <EnvelopeClosedIcon className="w-6 h-6 mr-2" />
          Email
        </Link>
      </div>
    </div>
  );
};

export default Connect;
