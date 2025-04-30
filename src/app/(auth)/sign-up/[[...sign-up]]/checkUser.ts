import { db } from '@/lib/util/db';
import { RowDataPacket } from 'mysql2/promise';
export default async function checkUser() {
  const [rows] = await db.execute<RowDataPacket[]>('SELECT * FROM posts');
  return rows.length !== 0;
}
