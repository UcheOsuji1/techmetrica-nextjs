import { NextResponse } from 'next/server';
import { db } from '@/lib/util/db';
import { RowDataPacket } from 'mysql2/promise';
export async function POST(req: Request) {
  try {
    const { email, username } = await req.json();
    const [rows] = await db.execute<RowDataPacket[]>(
      'SELECT * FROM Users WHERE email = ?',
      [email],
    );

    if (rows.length > 0) {
      return NextResponse.json({ error: 'User Exists' }, { status: 400 });
    }

    const [result] = await db.execute(
      'INSERT INTO Users (email, username) VALUES (?, ?)',
      [email, username],
    );
    console.log(result);
    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json(
      { error: 'Failed to create post.' },
      { status: 500 },
    );
  }
}
