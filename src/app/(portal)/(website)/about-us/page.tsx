import AboutUsOne from '@/components/about-us-page/about-us-page-one/about-us-page-one';
import AboutUsTwo from '@/components/about-us-page/about-us-page-two/about-us-page-two';
import React from 'react';

const About = () => {
  return (
    <div className="flex flex-col">
      <AboutUsOne />
      <AboutUsTwo />
    </div>
  );
};

export default About;
