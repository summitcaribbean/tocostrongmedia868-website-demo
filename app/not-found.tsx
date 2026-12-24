import { Board } from '@/components/board';
import { ButtonLink } from '@/components/ui';

export default function NotFound() {
  return <section className="missing wrap"><Board name="missing" as="h1" />
    <p>That page isn’t here. The event may have moved, so try the full coverage list.</p>
    <div className="row"><ButtonLink href="/work">See all coverage</ButtonLink><ButtonLink tone="line" href="/">Go home</ButtonLink></div></section>;
}
