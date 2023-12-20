import PeopleCard from '@/components/people-page/people-card';
import { Raleway } from 'next/font/google';
import PeopleInfo from '@/components/people-info/people-info';
const raleway = Raleway({ subsets: ['latin'] });

const People = () => {
  return <PeopleInfo />;
};

export default People;
