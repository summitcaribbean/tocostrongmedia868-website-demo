import { Board } from './board';
import { Coverage, type Format } from './coverage';
import { Closer } from './ui';

export function CoveragePage({ format, lead }: { format?: Format; lead: string }) {
  return <>
    <header className="page-head wrap"><Board name="find" as="h1" /><p>{lead}</p></header>
    <Coverage format={format} />
    <Closer />
  </>;
}
