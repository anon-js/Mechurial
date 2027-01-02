'use client';

import { useMemo, useState } from 'react';

import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/select';
import {
  MEAL_TIME_LABEL,
  MEAL_TIMES,
  type MealTime,
} from '@/constants/meal-times';
import { Menu } from '@/lib/menus';
import { cn } from '@/lib/utils';

const ITEM_HEIGHT = 48;
const SPIN_ITEMS = 30;

type Props = { defaultMealTime: MealTime; menus: Menu[] };

function pickExcept(foods: readonly string[], except?: string) {
  const pool = foods.length > 1 ? foods.filter((f) => f !== except) : foods;
  return pool[Math.floor(Math.random() * pool.length)];
}

export default function MechuForm({ defaultMealTime, menus }: Props) {
  const [mealTime, setMealTime] = useState(defaultMealTime);
  const [reel, setReel] = useState<string[]>(['이거']);
  const [offset, setOffset] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const current = reel[reel.length - 1];

  const foods = useMemo(
    () =>
      menus.filter((m) => m.mealTimes.includes(mealTime)).map((m) => m.name),
    [menus, mealTime],
  );

  const spin = () => {
    if (spinning || foods.length === 0) return;
    setSpinning(true);

    const nextReel = [current];
    for (let i = 0; i < SPIN_ITEMS; i++) {
      nextReel.push(pickExcept(foods, nextReel[nextReel.length - 1]));
    }
    nextReel.push(pickExcept(foods, current));

    setReel(nextReel);
    setAnimating(false);
    setOffset(0);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setAnimating(true);
        setOffset((nextReel.length - 1) * ITEM_HEIGHT);
      });
    });
  };

  return (
    <form className="mx-auto flex max-w-md flex-1 flex-col items-center gap-4 text-xl font-semibold">
      <div className="flex flex-1 flex-col items-center justify-center gap-4">
        <div className="flex flex-row items-center justify-center gap-2">
          <span>오늘</span>

          <Select
            id="mealTime"
            name="mealTime"
            aria-label={`선택된 식사시간: ${MEAL_TIME_LABEL[mealTime]}, 식사시간을 변경할 수 있어요.`}
            value={mealTime}
            onChange={(e) => setMealTime(e.target.value as MealTime)}
            disabled={spinning}
          >
            {MEAL_TIMES.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </Select>

          <span>은</span>
        </div>

        <div className="flex min-w-0 items-center justify-center gap-2">
          <div
            className="relative min-w-0 flex-1 overflow-hidden rounded-xl border border-border px-4"
            style={{ height: ITEM_HEIGHT }}
          >
            <div
              className={cn(
                'flex flex-col will-change-transform',
                animating
                  ? 'transition-transform duration-(--duration-spin) ease-spin'
                  : 'transition-none',
              )}
              style={{
                transform: `translateY(-${offset}px)`,
              }}
              onTransitionEnd={() => setSpinning(false)}
            >
              {reel.map((food, i) => (
                <div
                  key={i}
                  aria-hidden="true"
                  className="flex shrink-0 items-center justify-center"
                  style={{ height: ITEM_HEIGHT }}
                >
                  {food}
                </div>
              ))}
            </div>
          </div>

          <p className="sr-only" aria-live="polite">
            {spinning ? '' : current}
          </p>

          <span className="shrink-0">어때?</span>
        </div>
      </div>

      <Button
        type="button"
        onClick={spin}
        disabled={spinning || foods.length === 0}
      >
        {spinning ? '고르는 중...' : '메뉴 추천받기'}
      </Button>
    </form>
  );
}
