import { homeMarkup } from '@/home3d/markup';
import { HomeExperience } from '@/home3d/HomeExperience';

export default function Home() {
  return (
    <>
      <div className="cc3d" dangerouslySetInnerHTML={{ __html: homeMarkup() }} />
      <HomeExperience />
    </>
  );
}
