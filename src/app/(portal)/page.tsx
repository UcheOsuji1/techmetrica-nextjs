import HomePageOne from '@/components/home-page/home-page-one/home-page-one';
import HomePageTwo from '@/components/home-page/home-page-two/home-page-two';

export default function Home() {
  return (
    <main className="w-full">
      <HomePageOne />
      <HomePageTwo loggedIn={false} />
    </main>
  );
}
