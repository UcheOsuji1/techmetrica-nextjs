import FAQ from '@/components/FaqAccordion/faq-accordion';
import { DemographicForm } from '@/components/Form/form';
import HomePageOne from '@/components/HomePage/HomePageOne/HomePageOne';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="px-[120px] w-full">
      <HomePageOne />
    </main>
  )
}
