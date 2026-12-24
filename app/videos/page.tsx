import type { Metadata } from 'next';
import { Screening } from '@/components/screening';

export const metadata: Metadata = { title: 'Reels', description: 'Carnival, J’ouvert, live event and cruise reels shared by Toco Strong Media 868.' };

export default function Videos() { return <Screening />; }
