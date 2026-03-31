import { SlideLayout } from '../components/SlideLayout';
import Slide1Scene from '../editor/slide1/Slide1Scene';
import { defaultSlide1Snapshot } from '../editor/slide1/defaultSnapshot';

export default function IntroSlide() {
  return (
    <SlideLayout hasAccentBar={false} contentMode="full">
      <div className="relative h-full w-full">
        <Slide1Scene snapshot={defaultSlide1Snapshot} />
      </div>
    </SlideLayout>
  );
}
