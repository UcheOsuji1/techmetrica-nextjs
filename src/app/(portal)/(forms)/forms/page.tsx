import { Separator } from '@/components/ui/separator';
import { DemographicForm } from '@/components/form/form';

const Forms = () => {
  return (
    <div className="mt-4 flex justify-center ">
      <div className="w-6/12 border-2 rounded-md p-8 m-2">
        <h3 className="text-3xl font-medium">Example Form</h3>
        <p className="text-sm text-muted-foreground">
          This is just a test form.
        </p>
        <div></div>
        <Separator className="mb-4" />
        <DemographicForm />
      </div>
    </div>
  );
};

export default Forms;
