import { NextResponse } from 'next/server';
import pool from '@/lib/util/db';

export async function GET() {
  try {
    const [rows] = await pool.query(`
      SELECT gameID, name 
      FROM Game
      ORDER BY name
    `);

    return NextResponse.json(rows);
  } catch (error) {
    console.error('Failed to fetch games:', error);
    return NextResponse.json(
      { error: 'Failed to fetch games' },
      { status: 500 },
    );
  }
}
