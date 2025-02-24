import { db } from '@/lib/util/db';
import { RowDataPacket } from 'mysql2/promise';
export default async function checkUser() {
  const [rows] = await db.execute<RowDataPacket[]>('SELECT * FROM posts');
  return rows.length !== 0;
}

useEffect(() => {
  const checkUserAndFetchData = async () => {
    let bool = await checkUser(); // Ensure that checkUser() completes
    if (data?.user && bool) {
      const response = await fetch('/api/robotEmotions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: data?.user?.email,
          username: data?.user?.email?.split('@')[0],
        }),
      });

      const result = await response.json();
      console.log(result); // Handle the result as needed
    }
  };

  checkUserAndFetchData();
}, [data]);
