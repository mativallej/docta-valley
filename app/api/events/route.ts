import { NextResponse } from 'next/server';
import { communityEvents } from '@/data/events';

export async function GET() {
  return NextResponse.json({ events: communityEvents });
}
