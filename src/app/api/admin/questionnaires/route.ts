import { NextResponse } from 'next/server';
import pool from '@/lib/util/db';
import { RowDataPacket } from 'mysql2';

interface ColumnRow extends RowDataPacket {
  COLUMN_NAME: string;
}

const SURVEY_FIELDS = [
  'political_attitudes',
  'political_party',
  'subscribed',
  'strong_democrat',
  'closer_party_affiliation',
  'ethnicity',
  'gender',
  'ladder',
];

export async function GET() {
  try {
    // Create placeholders for the IN clause based on array length
    const placeholders = SURVEY_FIELDS.map(() => '?').join(', ');

    const [rows] = await pool.query<ColumnRow[]>(
      `
      SELECT COLUMN_NAME 
      FROM INFORMATION_SCHEMA.COLUMNS 
      WHERE TABLE_NAME = 'Survey'
      AND COLUMN_NAME IN (${placeholders})
    `,
      [...SURVEY_FIELDS],
    );

    console.log(
      'Survey fields found:',
      rows.map((row) => row.COLUMN_NAME),
    );

    return NextResponse.json({
      fields: rows.map((row) => row.COLUMN_NAME),
    });
  } catch (error) {
    console.error('Failed to fetch survey fields:', error);
    return NextResponse.json(
      { error: 'Failed to fetch survey fields' },
      { status: 500 },
    );
  }
}
