import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';
import Image from 'next/image';

const people = [
  {
    name: 'John Doe',
    title: 'Software Engineer',
    image: '/assets/images/Avatar.svg',
  },
  {
    name: 'Jane Smith',
    title: 'UX Designer',
    image: '/assets/images/Avatar.svg',
  },
  {
    name: 'Bob Johnson',
    title: 'Product Manager',
    image: '/assets/images/Avatar.svg',
  },
];

const People = () => {
  return (
    <div className="grid gap-4 p-20 lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 justify-items-center">
      {people.map((person) => (
        <Card className="w-7/12" key={person.name}>
          <CardHeader>
            <Image
              src={person.image}
              alt={person.name}
              width={400}
              height={400}
            />
          </CardHeader>
          <CardContent>
            <CardTitle className="text-lg font-bold">{person.name}</CardTitle>
            <CardDescription className="text-muted-foreground">
              {person.title}
            </CardDescription>
          </CardContent>
          <CardFooter>
            <Button className="font-bold py-2 px-4 rounded">Connect</Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
};

export default People;
