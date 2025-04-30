import { NextResponse } from 'next/server';
import pool from '@/lib/util/db';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const queryType = searchParams.get('queryType') || 'exhaustive';
  const games = searchParams.getAll('games');
  const sampleSize = parseInt(searchParams.get('sampleSize') || '100', 10);

  // Parse the survey filters from the URL search params
  const surveyFilters: Record<string, string[]> = {};

  // Parse survey filters using Array.from
  Array.from(searchParams.entries()).forEach(([key, value]) => {
    if (key.startsWith('surveyFilters.')) {
      const filterCategory = key.replace('surveyFilters.', '');
      try {
        surveyFilters[filterCategory] = JSON.parse(value);
      } catch (error) {
        console.error(`Failed to parse filter for ${filterCategory}:`, error);
      }
    }
  });

  console.log('Query params:', {
    queryType,
    games,
    sampleSize,
    surveyFilters,
  });

  try {
    // Start building the SQL query with aggregate functions for Survey data
    let query = `
      SELECT 
        Users.id, 
        Users.username, 
        Users.email,
        GROUP_CONCAT(DISTINCT Game.name) as games_played,
        MAX(GameResult.technology) as technology,
        MAX(GameResult.association) as association,
        JSON_OBJECT(
          'sex', MAX(Survey.sex),
          'gender', MAX(Survey.gender),
          'age', MAX(Survey.age),
          'ethnicity', MAX(Survey.ethnicity),
          'children', MAX(Survey.children),
          'served_in_military', MAX(Survey.served_in_military),
          'income_level', MAX(Survey.income_level),
          'education_level', MAX(Survey.education_level),
          'employment_status', MAX(Survey.employment_status),
          'employment_sector', MAX(Survey.employment_sector),
          'housing_status', MAX(Survey.housing_status)
        ) as survey_data,
        JSON_OBJECT(
          'round', MAX(GameResult.round),
          'technology', MAX(GameResult.technology),
          'association', MAX(GameResult.association),
          'roundType', MAX(GameResult.roundType)
        ) as game_result_data
      FROM Users
      LEFT JOIN GameResult ON Users.email = GameResult.email
      LEFT JOIN Game ON GameResult.gameID = Game.gameID
      LEFT JOIN Survey ON Users.email = Survey.email
      WHERE 1=1
    `;

    const params: any[] = [];

    // Add game filters
    if (games.length > 0) {
      query += ` AND Game.gameID IN (${games.map(() => '?').join(',')})`;
      params.push(...games);
    }

    // Add survey filters (proper mapping plural to singular)
    Object.entries(surveyFilters).forEach(([category, values]) => {
      if (values.length > 0) {
        // Map plural filter names to correct DB column names
        const columnMappings: Record<string, string> = {
          sexes: 'sex',
          genders: 'gender',
          ethnicities: 'ethnicity',
          income_levels: 'income_level',
          education_levels: 'education_level',
          employment_statuses: 'employment_status',
          employment_sectors: 'employment_sector',
          housing_statuses: 'housing_status',
        };

        // Use the mapping if available, otherwise use the category name
        const fieldName = columnMappings[category] || category;

        query += ` AND Survey.${fieldName} IN (${values
          .map(() => '?')
          .join(',')})`;
        params.push(...values);
      }
    });

    // Group by user ID
    query += ` GROUP BY Users.id`;

    // Add LIMIT based on queryType
    if (queryType === 'sample') {
      query += ` ORDER BY RAND() LIMIT ?`;
      params.push(sampleSize);
    }

    console.log('Executing query:', query);
    console.log('With params:', params);

    const [results] = await pool.query(query, params);
    console.log(
      `Query returned ${Array.isArray(results) ? results.length : 0} results`,
    );

    return NextResponse.json(results);
  } catch (error) {
    console.error('Query execution failed:', error);
    return NextResponse.json(
      { error: 'Failed to execute query' },
      { status: 500 },
    );
  }
}
