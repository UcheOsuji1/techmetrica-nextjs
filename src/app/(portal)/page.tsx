import FAQ from '@/components/FaqAccordion/faq-accordion';
import HomePageOne from '@/components/HomePage/HomePageOne/HomePageOne';
import { DemographicForm } from '@/components/Form/form';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import HomePageTwo from '@/components/HomePage/HomePageTwo/HomePageTwo';

export default function Home() {
  return (
    <main className="px-[120px] w-full">
      <HomePageOne />
      <HomePageTwo />
    </main>
  );
}
