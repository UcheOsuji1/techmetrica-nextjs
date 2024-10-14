import React from 'react';
import robotImages from '../assets/robots.ts';
interface FinalData {
  data: any[];
}

type dataT = {
  selected: boolean;
  photo: string;
};

type robotState = {
  [key in (typeof robotImages)[number]['key']]: dataT[];
};

export default function ProfilePage({ data }: robotState) {
  return (
    <div className="h-auto lg:h-[550px] w-full mb-5">
      <div className="w-full h-full flex flex-col lg:flex-row">
        {/* Left Column (Small boxes) */}
        <div className="h-auto lg:h-[90%] w-full lg:w-[30%] flex flex-col items-center lg:items-start mb-5 lg:mb-0">
          <div className="h-[50px] lg:h-[15%] w-[90%] lg:w-[95%] border-2 border-[rgb(59,174,181)] mb-5"></div>
          <div className="h-[200px] lg:h-[80%] w-[90%] lg:w-[95%] border-2 border-[rgb(59,174,181)]"></div>
        </div>

        {/* Right Column (Main content) */}
        <div className="h-full w-full lg:w-[70%] flex flex-col items-center lg:items-start">
          <div className="h-full w-[90%] lg:w-[95%] border-2 border-[rgb(59,174,181)] flex flex-col items-center justify-between">
            <div className="h-[80%] w-full"></div>
            <hr className="w-[80%] border border-[rgb(59,174,181)]" />
            <div className="h-[20%] w-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
