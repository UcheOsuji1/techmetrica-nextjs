import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { db } from '@/lib/util/db';

export async function POST(request: Request) {
  const connection = await db.getConnection();

  try {
    const { email, username, survey = {}, ...userData } = await request.json();
    const derivedUsername = username || email.split('@')[0];

    const userQuery = `
      INSERT INTO Users (
        email, 
        username, 
        firstName,
        lastName,
        age,
        race,
        sex,
        country,
        state,
        city
      ) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?) 
      ON DUPLICATE KEY UPDATE email = email
    `;

    await connection.execute(userQuery, [
      email || null,
      derivedUsername,
      userData.firstName || 'Anonymous',
      userData.lastName || 'User',
      userData.age || 0,
      userData.race || 'Not Specified',
      userData.sex || 'N/A',
      userData.country || 'Not Specified',
      userData.state || 'Not Specified',
      userData.city || 'Not Specified',
    ]);

    await connection.commit();

    return NextResponse.json({
      message: 'User and survey data added successfully',
    });
  } catch (error: any) {
    await connection.rollback();

    if (error.code === 'ER_DUP_ENTRY') {
      return NextResponse.json(
        { error: 'Email already exists' },
        { status: 400 },
      );
    }

    console.error('Error inserting user and survey:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 },
    );
  } finally {
    connection.release();
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const ageAbove = searchParams.get('ageAbove');
    const country = searchParams.get('country');
    const race = searchParams.get('race');

    let query = 'SELECT * FROM Users WHERE 1=1';
    const values: (string | number)[] = [];

    if (ageAbove) {
      query += ' AND age > ?';
      values.push(parseInt(ageAbove));
    }

    if (country) {
      query += ' AND country = ?';
      values.push(country);
    }

    if (race) {
      query += ' AND race = ?';
      values.push(race);
    }

    const [users] = await db.query(query, values);

    return NextResponse.json({ users });
  } catch (error) {
    console.error('Error fetching users:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 },
    );
  }
}
