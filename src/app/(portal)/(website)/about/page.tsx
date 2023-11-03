import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Icons } from '@/components/icons';
import { LinkedInLogoIcon, EnvelopeClosedIcon } from '@radix-ui/react-icons';
import Link from 'next/link';
import FAQ from '@/components/faq-accordion/faq-accordion';
import { Separator } from '@/components/ui/separator';
const About = () => {
  return (
    <div className="px-20 text-center mt-4">
      <h1 className="text-4xl font-bold mt-4"></h1>
      <p className="text-lg">
        Innovative research platform developed by a Nyvia Projects to facilitate
        psychological research studies.
      </p>
    </div>
  );
};

export default About;
