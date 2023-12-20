import PeopleCard from '@/components/people-page/people-card';
import { Raleway } from 'next/font/google';
const people = [
  {
    name: 'Abe Rutchick',
    title: 'Principal Investigator',
    image: '/assets/images/Avatar.svg',
  },
  {
    name: 'Paloma Santos',
    title: 'Director',
    image: '/assets/images/Avatar.svg',
  },
  {
    name: 'Parker Anderson',
    title: 'UX/UI Designer',
    image: '/assets/images/Avatar.svg',
  },
  {
    name: 'Jesus Delgado',
    title: 'Quantative Consultant',
    image: '/assets/images/Avatar.svg',
  },
  {
    name: 'Gevork Manukyan',
    title: 'Full-Stack Developer',
    image: '/assets/images/Avatar.svg',
  },
  {
    name: 'Leo Hacopian',
    title: 'Software Developer',
    image: '/assets/images/Avatar.svg',
  },
  {
    name: 'Yaghobi Lia',
    title: 'Software Developer',
    image: '/assets/images/Avatar.svg',
  },
  {
    name: 'Gevorg Atoyan',
    title: 'Lead Software Developer',
    image: '/assets/images/Avatar.svg',
  },
  {
    name: 'Ravi Tapia',
    title: 'Software Developer',
    image: '/assets/images/Avatar.svg',
  },
];
const raleway = Raleway({ subsets: ['latin'] });

const People = () => {
  return (
    <div className="flex flex-col justify-around w-screen">
      <h1
        className={`text-black ${raleway.className} font-bold md:text-6xl text-4xl p-6 mt-10 md:ml-[150px]`}
      >
        {' '}
        Our Team{' '}
      </h1>
      <div className="flex flex-wrap">
        {people.map((person, index) => (
          <PeopleCard
            key={index}
            firstName={person.name.split(' ')[0]}
            lastName={person.name.split(' ')[1]}
            title={person.title}
            image={person.image}
          />
        ))}
      </div>
    </div>
  );
};

export default People;
