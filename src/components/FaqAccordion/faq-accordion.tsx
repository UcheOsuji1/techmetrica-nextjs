import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

import React from 'react';

const FAQ = () => {
  return (
    <div className="container w-5/12 mx-auto">
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="item-1">
          <AccordionTrigger>What is Techmetrica?</AccordionTrigger>
          <AccordionContent>
            Techmetrica is a research platform for psychological experiments,
            that are conducted through fun games.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3">
          <AccordionTrigger>Who are we?</AccordionTrigger>
          <AccordionContent>
            We are a team of researchers and developers based from CSU,
            Northridge.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>What happens to your data?</AccordionTrigger>
          <AccordionContent>
            We perform studies based on the collected data. To see more details
            about privacy go (link).
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
};

export default FAQ;
