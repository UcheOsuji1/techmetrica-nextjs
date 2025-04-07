import { NextResponse } from 'next/server';
import { db } from '@/lib/util/db';

export async function POST(request: Request) {
  try {
    const surveyData = await request.json();

    // Log the received data
    console.log('Received survey data:', surveyData);

    // You would typically validate the data here

    // Get the current user's email (in a real app, from authentication)
    // For now, we'll use a placeholder or let it be null
    const userEmail = null; // In a real app: getUserEmail() from session/auth

    // Insert into the Survey table
    const connection = await db.getConnection();

    try {
      await connection.beginTransaction();

      const surveyQuery = `
        INSERT INTO Survey (
          email,
          sex,
          gender,
          age,
          ethnicity,
          children,
          served_in_military,
          income_level,
          education_level,
          employment_status,
          employment_sector,
          housing_status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          sex = VALUES(sex),
          gender = VALUES(gender),
          age = VALUES(age),
          ethnicity = VALUES(ethnicity),
          children = VALUES(children),
          served_in_military = VALUES(served_in_military),
          income_level = VALUES(income_level),
          education_level = VALUES(education_level),
          employment_status = VALUES(employment_status),
          employment_sector = VALUES(employment_sector),
          housing_status = VALUES(housing_status)
      `;

      await connection.execute(surveyQuery, [
        userEmail,
        surveyData.sex || null,
        surveyData.gender || null,
        surveyData.age || null,
        surveyData.ethnicity || null,
        surveyData.children || false,
        surveyData.served_in_military || false,
        surveyData.income_level || null,
        surveyData.education_level || null,
        surveyData.employment_status || null,
        surveyData.employment_sector || null,
        surveyData.housing_status || null,
      ]);

      await connection.commit();

      return NextResponse.json({
        success: true,
        message: 'Survey data submitted successfully',
      });
    } catch (error) {
      await connection.rollback();
      console.error('Database error:', error);
      throw error;
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Error processing survey:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to submit survey data',
      },
      { status: 500 },
    );
  }
}
