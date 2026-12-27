import { NextResponse } from 'next/server';
import { communityStartups } from '@/data/startups';

export async function GET() {
  return NextResponse.json(communityStartups);
}
