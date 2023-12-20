import React from 'react';
import { Raleway, Roboto_Slab } from 'next/font/google';
import Image from 'next/image';
import Link from 'next/link';

const raleway = Raleway({ subsets: ['latin'] });
const robotSlab = Roboto_Slab({ subsets: ['latin'] });

function PeopleCard({
  firstName = 'firstName',
  lastName = 'lastName',
  title = 'role',
  image = '/assets/images/Avatar.svg',
}) {
  return (
    <div className="flex flex-col items-center relative mb-16 h-[475px] w-1/2">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="412"
        height="294"
        viewBox="0 0 412 294"
        fill="none"
        className="absolute w-[175px] md:w-auto"
      >
        <path
          d="M67.1501 0H411.51L344.36 293.285H0L67.1501 0Z"
          fill="#3BAEB5"
        />
      </svg>
      <Image
        src={image}
        alt={`${firstName}_${lastName}`}
        className="w-64 h-64 mb-4 absolute top-[15px]"
        width={300}
        height={300}
      />
      <div className="absolute bottom-[50px] w-[412px] mt-5">
        <h3
          className={`text-techmetrica-red relative text-4xl ${robotSlab.className} justify-start`}
        >
          {' '}
          {firstName} {lastName}
        </h3>
        <h3
          className={`text-black relative text-3xl mb-2 ${robotSlab.className}`}
        >
          {title}
        </h3>
        <Link
          href="/people/people-info"
          className={`text-black relative text-lg ${robotSlab.className}`}
        >
          View Biography
        </Link>
      </div>
    </div>
  );
}

export default PeopleCard;
