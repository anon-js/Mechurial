import MechuForm from '@/components/mechu-form';
import { getDefaultMealTime } from '@/constants/meal-times';
import { getMenus } from '@/lib/menus';

export default async function Page() {
  const menus = await getMenus();
  return <MechuForm defaultMealTime={getDefaultMealTime()} menus={menus} />;
}
