import { cn } from '@/lib/utils';
import Image from 'next/image';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import Link from 'next/link';

type CardProps = React.ComponentProps<typeof Card>;

export function DroneDecisions({ className, ...props }: CardProps) {
  return (
    <Card className={cn('flex-auto', className)} {...props}>
      <CardHeader>
        <CardTitle>Drone Decisions</CardTitle>
        <CardDescription>When should armed drones be used?</CardDescription>
        <CardDescription className="text-xs">
          Average time: 8min
        </CardDescription>
      </CardHeader>
      <CardContent className="">
        <div className=" flex justify-center rounded-md border p-4">
          <Image
            className=""
            src="/assets/images/Games.svg"
            alt="Game Logo"
            width={120}
            height={120}
            priority
          />
        </div>
      </CardContent>
      <CardFooter>
        <Link href="/drone-game" className="w-full">
          <Button className=" w-full font-bold">Play</Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
