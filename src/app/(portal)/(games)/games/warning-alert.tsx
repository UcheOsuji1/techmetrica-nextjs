import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ExclamationTriangleIcon } from '@radix-ui/react-icons';
import React from 'react';

const WarningAlert = () => {
  return (
    <div className="container w-1/2 justify-center mt-10">
      <Alert variant="destructive">
        <ExclamationTriangleIcon className="h-4 w-4" />
        <AlertTitle>Warning</AlertTitle>
        <AlertDescription>
          Games are under development and buggy! They are invisible in dark
          mode!
        </AlertDescription>
      </Alert>
    </div>
  );
};

export default WarningAlert;
