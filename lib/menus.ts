import type { RowDataPacket } from 'mysql2';

import type { MealTime } from '@/constants/meal-times';

import { db } from './db';

export type Menu = { id: number; name: string; mealTimes: MealTime[] };

type MenuRow = RowDataPacket & { id: number; name: string; meal_times: string };

export async function getMenus(): Promise<Menu[]> {
  const [rows] = await db.query<MenuRow[]>(
    'SELECT id, name, meal_times FROM menus',
  );
  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    mealTimes: row.meal_times.split(',') as MealTime[],
  }));
}
