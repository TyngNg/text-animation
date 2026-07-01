import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import bg1 from './assets/1.jpg';
import bg2 from './assets/2.jpg';
import bg3 from './assets/3.jpg';
import { Section } from './components/Section';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const bgs = [bg1, bg2, bg3, bg1];
  const txt = ['photo', 'motion', 'web', 'photo'];

  return bgs.map((bg, index) => {
    return (
      <Section bg={bg} txt={txt[index]} index={index} key={`${bg}-${index}`} />
    );
  });
}
