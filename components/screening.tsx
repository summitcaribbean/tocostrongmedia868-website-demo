import { Board } from './board';
import { Montage } from './montage';
import { ReelWall } from './reel-wall';
import { Closer } from './ui';

export function Screening({ initial }: { initial?: string }) {
  return <>
    <header className="page-head screening-head wrap"><Board name="reels" as="h1" />
      <p>Six reels from the road, the lime and the water. Pick a screen to open it, then watch the footage on Instagram.</p></header>
    <ReelWall initial={initial} syncPath />
    <Montage />
    <Closer service="videography" />
  </>;
}
