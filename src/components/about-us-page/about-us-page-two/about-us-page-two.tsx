import SkewedTitle from '@/components/skewed-title/skewed-title';
import './about-us-page-two.css';
import { FONT_SIZES } from '@/components/skewed-title/skewed-title';
import Image from 'next/image';
import { Raleway } from 'next/font/google';

const raleway = Raleway({ subsets: ['latin'] });

export default function AboutUsTwo() {
  return (
    <section
      className={`h-screen bg-cream relative bg-opacity-50 text-black ${raleway.className}`}
    >
      <SkewedTitle
        className="absolute -inset-y-16 text-white"
        text="Our Values"
        fg_color="techmetrica-red"
        bg_color="techmetrica-dark-red"
        font_size={FONT_SIZES.LARGE}
      />
      <div className="flex flex-row justify-around items-center h-full px-44 translate-y-[-7%]">
        <div className={'w-[373px]'}>
          <Image
            src="/assets/images/Values1.png"
            alt="curiosity"
            width={373}
            height={387}
          />

          <h3 className={`text-3xl font-bold mb-2`}> Curiosity </h3>
          <p className="description max-w-[373px]">
            By playing our games, you learn about how your beliefs, feelings,
            and values relate to a world shaped by technology. 
          </p>
        </div>
        <div className={'w-[373px]'}>
          <Image
            src="/assets/images/Values2.png"
            alt="curiosity"
            width={373}
            height={387}
          />
          <h3 className={`text-3xl font-bold mb-2`}> Inclusion </h3>
          <p className="description max-w-[373px]">
            Everyone is welcome: we want to reach as many people as we can,
            including people who don’t usually engage with scientific research.
          </p>
        </div>
        <div className={'w-[373px]'}>
          <Image
            src="/assets/images/Values3.png"
            alt="curiosity"
            width={373}
            height={387}
          />
          <h3 className={`text-3xl font-bold mb-2`}> Dignity </h3>
          <p className="description max-w-[373px]">
            We do research with people, not on them: we treat participants like
            people, respecting their time and the knowledge they provide, and
            offering them something they value.
          </p>
        </div>
      </div>
    </section>
  );
}
