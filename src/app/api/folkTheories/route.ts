import { NextResponse } from 'next/server';
import { db } from '@/lib/util/db';

export async function POST(req: Request) {
  try {
    const { email, gameId, round, resultData } = await req.json();
    console.log(gameId);
    const resultDataString = JSON.stringify(resultData);
    const [result] = await db.execute(
      'INSERT INTO GameResults (email, gameId, round, resultData) VALUES (?, ?, ?, ?)',
      [email, gameId, round, resultDataString],
    );

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json(
      { error: 'Failed to create post.' },
      { status: 500 },
    );
  }
}
