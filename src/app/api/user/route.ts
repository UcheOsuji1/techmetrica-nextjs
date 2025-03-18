import { NextResponse } from 'next/server';
import pool from '@/lib/util/db';

export async function POST(request: Request) {
  try {
    const { email, username, survey = {}, ...userData } = await request.json();


    const query = `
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
      VALUES (?, ?, 'Anonymous', 'User', 0, 'Not Specified', 'N/A', 'Not Specified', 'Not Specified', 'Not Specified') 
      ON DUPLICATE KEY UPDATE email = email
    `;

    const username = email.split('@')[0] || email;
    const [result] = await pool.execute(query, [email, username]);

      await connection.execute(userQuery, [
        email || null,
        username || email.split('@')[0], // Fallback to email prefix if username not provided
        userData.firstName || null,
        userData.lastName || null,
        userData.age || null,
        userData.race || null,
        userData.sex || null,
        userData.country || null,
        userData.state || null,
        userData.city || null,
      ]);


    if ((error as any).code === 'ER_DUP_ENTRY') {
      return NextResponse.json(
        { error: 'Email already exists' },
        { status: 400 },
      );
    }

      await connection.commit();
      return NextResponse.json({
        message: 'User and survey data added successfully',
      });
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Error inserting user and survey:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 },
    );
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

    const [users] = await pool.query(query, values);

    return NextResponse.json({ users });
  } catch (error) {
    console.error('Error fetching users:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 },
    );
  }
}
