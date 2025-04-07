import { NextResponse } from 'next/server';
import { db } from '@/lib/util/db';

export async function POST(request: Request) {
  try {
    const { email, datePlayed, round, technology, association, roundType } =
      await request.json();

    const requiredFields = {
      email,
      datePlayed,
      round,
      technology,
      association,
      roundType,
    };

    const missingFields = Object.entries(requiredFields)
      .filter(([_, value]) => !value)
      .map(([key]) => key);

    if (missingFields.length > 0) {
      console.log('Missing fields:', missingFields);
      return NextResponse.json(
        { error: `Missing required fields: ${missingFields.join(', ')}` },
        { status: 400 },
      );
    }

    const validAssociations = ['Try', 'Buy', 'Goodbye', 'Yes', 'No'];
    if (!validAssociations.includes(association)) {
      console.log('Invalid association:', association);
      return NextResponse.json(
        { error: 'Invalid association value' },
        { status: 400 },
      );
    }

    const formattedDate = new Date(datePlayed)
      .toISOString()
      .slice(0, 19)
      .replace('T', ' ');

    const query = `
      INSERT INTO GameResult (
        email,
        datePlayed,
        round,
        technology,
        association,
        roundType
      ) VALUES (?, ?, ?, ?, ?, ?)
    `;

    const [result] = await db.execute(query, [
      email,
      formattedDate,
      round,
      technology,
      association,
      roundType,
    ]);

    return NextResponse.json({
      message: 'Game result saved successfully',
      result,
    });
  } catch (error) {
    console.error('Error saving game result:', error);

    if ((error as any).code === 'ER_NO_REFERENCED_ROW_2') {
      return NextResponse.json(
        { error: 'User not found in database' },
        { status: 400 },
      );
    }

    if ((error as any).code === 'ER_DUP_ENTRY') {
      return NextResponse.json(
        { error: 'This result has already been recorded' },
        { status: 400 },
      );
    }

    return NextResponse.json(
      { error: 'Failed to save game result' },
      { status: 500 },
    );
  }
}
