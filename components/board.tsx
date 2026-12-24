import type { CSSProperties, ElementType, Ref } from 'react';
import boards from '@/content/boards.json';

export type BoardName = keyof typeof boards;

/**
 * A headline set like a painted fete sign: every line stretches to fill the board.
 * Sizes and letter widths are measured ahead of time by scripts/fit-type.mjs, so nothing shifts on load.
 */
export function Board({ name, as: Tag = 'h2', id, className = '', ref, focusable = false }: {
  name: BoardName; as?: ElementType; id?: string; className?: string; ref?: Ref<HTMLElement>; focusable?: boolean;
}) {
  return <Tag ref={ref} id={id} className={'board ' + className} tabIndex={focusable ? -1 : undefined}>
    {boards[name].map(({ text, width, size }, index) => <span key={text} className="board-line"
      style={{ '--w': width, '--size': size, '--line': index } as CSSProperties}>{text}{index < boards[name].length - 1 ? ' ' : ''}</span>)}
  </Tag>;
}
