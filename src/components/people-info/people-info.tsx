import React from 'react';
import { Raleway, Roboto_Slab } from 'next/font/google';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronLeft } from 'lucide-react';

const raleway = Raleway({ subsets: ['latin'] });
const robotSlab = Roboto_Slab({ subsets: ['latin'] });

function PeopleInfo({
  first = 'firstName',
  last = 'lastName',
  title = 'role',
  image = '/assets/images/Avatar.svg',
}) {
  return (
    <div className="flex flex-col justify-around w-screen">
      <Link
        href="/people"
        className={`text-black ${raleway.className} font-bold md:text-6xl text-4xl p-6 mt-10 md:ml-[150px] flex-row flex`}
      >
        <ChevronLeft size={60} className="text-techmetrica-green" />
        Our Team
      </Link>
      <div className="flex flex-row w-full md:mt-8 mb-8 pb-16">
        <div className="pictureSection relative w-1/2 justify-center text-white">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="412"
            height="294"
            viewBox="0 0 412 294"
            fill="none"
            className="absolute z-0 top-2 md:top-10 right-8 md:right-16 w-[175px] md:w-auto"
          >
            <path
              d="M67.1501 0H411.51L344.36 293.285H0L67.1501 0Z"
              fill="#3BAEB5"
            />
          </svg>
          <Image
            src={image}
            alt={first + ' ' + last}
            width={300}
            height={300}
            className="absolute md:top-[75px] z-30 md:w-[200px] h-auto md:right-44 right-[70px] top-[100px] w-[100px]"
          />
        </div>
        <div
          className={`textSection flex flex-col justify-start text-black ${raleway.className} md:w-2/5 w-full`}
        >
          <h3 className="md:text-3xl mt-16 text-techmetrica-red font-bold">
            {first} {last}
          </h3>
          <h3 className="md:text-3xl">{title}</h3>
          <h4 className="md:text-xl font-bold pt-1 pb-1"> website.com </h4>
          <p className="mt-3 md:text-lg">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry&apos;s standard dummy
            text ever since the 1500s, when an unknown printer took a galley of
            type and scrambled it to make a type specimen book.
          </p>
        </div>
      </div>
    </div>
  );
}

export default PeopleInfo;
