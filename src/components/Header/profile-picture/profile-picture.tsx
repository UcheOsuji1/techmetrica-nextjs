'use client';
import Image from 'next/image';
import profile_pic from './profile-pic.png';
import { Raleway } from 'next/font/google';
import { signOut } from 'next-auth/react';
import { useSession } from 'next-auth/react';
const raleway = Raleway({ subsets: ['latin'] });

export default function ProfilePicture({ name = '' }) {
  const { data: session, status } = useSession();
  return (
    <div className="ProfilePicture flex items-center gap-x-8 cursor-pointer">
      <div className={`${raleway.className} text-[18px] font-[600]`}>
        Hi, {session?.user?.name}
      </div>
      <Image src={profile_pic} alt="Profile Picture" width="47" height="47" />
      <button
        onClick={() => signOut()}
        style={{ padding: '10px 20px', cursor: 'pointer' }}
      >
        Sign Out
      </button>
    </div>
  );
}
