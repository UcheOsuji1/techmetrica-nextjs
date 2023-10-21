import FAQ from '@/components/FaqAccordion/faq-accordion';
import { DemographicForm } from '@/components/form/form';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="w-screen p-10">
      <Link href="/forms">
        <Button size="lg">Test Form</Button>
      </Link>
      <div className="relative bottom-0 w-full">
        <FAQ />
      </div>
    </main>
  );
}
