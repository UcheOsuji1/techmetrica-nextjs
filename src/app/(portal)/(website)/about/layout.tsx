import FAQ from '@/components/faq-accordion/faq-accordion';
import Image from 'next/image';

interface AboutLayoutProps {
  children: React.ReactNode;
}

export default function AboutLayout({ children }: AboutLayoutProps) {
  return (
    <div className="flex flex-col items-center justify-center w-full flex-1">
      <Image
        src="Techmetrica.svg"
        alt="Techmetirca logo"
        width={200}
        height={200}
        className="rounded-full"
      />

      <div className="flex-1 lg:max-w-2xl mb-20">{children}</div>
      <FAQ />
    </div>
  );
}
