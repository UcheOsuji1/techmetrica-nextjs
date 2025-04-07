import { NextResponse } from 'next/server';
import pool from '@/lib/util/db';

export async function GET() {
  try {
    const [rows] = await pool.query('SELECT name, description FROM Technology');

    if (!Array.isArray(rows)) {
      console.error('Unexpected data format from database:', rows);
      return NextResponse.json(
        { error: 'Internal Server Error - Invalid data format' },
        { status: 500 },
      );
    }

    const technologies = rows.map((row: any) => ({
      name: row.name,
      description: row.description,
    }));

    return NextResponse.json({ technologies });
  } catch (error) {
    console.error('Error Fetching Technologies:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 },
    );
  }
}
