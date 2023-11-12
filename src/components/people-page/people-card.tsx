import React from 'react';
import { Raleway, Roboto_Slab } from 'next/font/google';
import Avatar from '@/public/assets/images/Avatar.svg';
import Image from 'next/image';

const raleway = Raleway({ subsets: ['latin'] });
const robotSlab = Roboto_Slab({ subsets: ['latin'] });

function PeopleCard({
  firstName = 'firstName',
  lastName = 'lastName',
  title = 'role',
  image ='/assets/images/Avatar.svg'
}) {
  return (
    <div className="flex flex-row w-full md:mt-8 mb-8 pb-16">
      <div className="pictureSection relative w-1/2 justify-center text-white">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="310"
          height="112"
          viewBox="0 0 310 112"
          fill="none"
          className="absolute right-2 z-10 w-[150px] h-[125px] md:w-auto md:h-auto md:top-0 top-6"
        >
          <path d="M32.5398 0H310L282.46 112H0.5L32.5398 0Z" fill="#D63335" />
        </svg>
        <h3
          className={`text-xl md:text-4xl absolute right-10 top-14 md:top-2 z-20 ${robotSlab.className} font-bold`}
        >
          {firstName}
        </h3>
        <h3
          className={`text-xl md:text-4xl absolute right-10 top-20 md:top-14 z-20 ${robotSlab.className} font-bold`}
        >
          {lastName}
        </h3>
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
          alt={firstName + ' ' + lastName}
          width={300}
          height={300}
          className="absolute md:top-[75px] z-30 md:w-[200px] h-auto md:right-44 right-[70px] top-[100px] w-[100px]"
        />
      </div>
      <div
        className={`textSection flex flex-col justify-start text-black ${raleway.className} md:w-2/5 w-full`}
      >
        <h3 className="md:text-3xl mt-16">{title}</h3>
        <h4 className="md:text-xl font-bold pt-1 pb-1"> website.com </h4>
        <p className="mt-3 md:text-lg">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry&apos;s standard dummy text
          ever since the 1500s, when an unknown printer took a galley of type
          and scrambled it to make a type specimen book.
        </p>
      </div>
    </div>
  );
}

export default PeopleCard;
