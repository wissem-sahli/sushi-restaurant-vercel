import Hero from '../components/Hero';
import ThreeDTextPage from '../components/downcompo/3Dtxt';
import Cards from '../components/downcompo/Cards';
import Gallery from '../components/downcompo/Gallery';
import { ScrollVelocity } from '../components/downcompo/Scrollfood';
import Reviews from '../components/Reviews';

export default function Home() {
  return (
    <>
      <Hero />
      <ThreeDTextPage />
      <Cards />
      <Gallery />
      {/*
      <ScrollVelocity
        texts={["Sushi - Nigiri - Maki - Temaki - California Roll - Uramaki - Chiraishi -"]}
        className="custom-scroll-text"
      />
      */}
      
      <Reviews />
    </>
  );
}