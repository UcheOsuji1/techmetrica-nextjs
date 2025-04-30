'use client';

import { signIn } from 'next-auth/react';
import Image from 'next/image';
import TechBrain from './techbrain.jpg';
import { useSession } from 'next-auth/react';
import { useEffect } from 'react';
export default function SignupPage() {
  const { data: session, status } = useSession();

  const handleGoogleSignup = () => {
    signIn('google', { callbackUrl: '/' });
  };

  const checkUser = async () => {
    if (!session?.user?.email) {
      console.error('Too early');
      return;
    }

    const email = session.user.email;
    const username = email.split('@')[0];

    try {
      const response = await fetch('/api/newUser', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, username }),
      });

      const result = await response.json();
      console.log('API Response:', result);
    } catch (error) {
      console.error('Failed to send request:', error);
    }
  };

  useEffect(() => {
    if (status === 'authenticated' && session) {
      checkUser();
    }
  }, [session, status]);

  return (
    <div className=" w-full h-[700px] flex justify-center items-center">
      <div className="h-[600px] w-[30%]">
        <Image
          src={TechBrain}
          alt="Descriptive text for the image"
          className="w-full h-full"
        />
      </div>
      <div className="h-[600px] w-[30%] flex flex-col justify-between p-3">
        <h1 className="text-6xl ">
          Create<span className=" text-red-500 text-6xl"> Your </span>Account
        </h1>
        <h3 className="text-3xl font-thin ">
          Start discovering about yourself now
        </h3>
        <button
          className="flex justify-center items-center border-2 border-[#3BAEB5] text-black px-4 py-2 hover:bg-[#3BAEB5] hover:text-white transition"
          onClick={handleGoogleSignup}
        >
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg"
            alt="Google Icon"
            className="h-5 w-5 mr-2"
          />
          Sign Up with Google
        </button>
        <span className=" text-xl h-[50px] flex items-center justify-center">
          or
        </span>
        <div className=" flex flex-col h-[60%] justify-around">
          <div className=" flex flex-col">
            {' '}
            <label className="text-xl">Username</label>
            <input type="text" className="border-2 border-[#3BAEB5]" />
          </div>
          <div className=" flex flex-col">
            {' '}
            <label className=" text-xl">Email</label>
            <input type="text" className="border-2 border-[#3BAEB5]" />
          </div>

          <div className="flex  justify-between">
            <div className=" flex flex-col w-[45%]">
              {' '}
              <label className="text-xl">Password</label>
              <input type="text" className="border-2 border-[#3BAEB5]" />
            </div>
            <div className=" flex flex-col w-[45%]">
              {' '}
              <label className="text-xl">Confirm Password</label>
              <input type="text" className="border-2 border-[#3BAEB5]" />
            </div>
          </div>
          <button className="h-[40px] bg-[#3BAEB5]  text-white text-lg">
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
