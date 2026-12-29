import { EggIcon } from '@/components/egg-icon';

export default function Header() {
  return (
    <header className="flex justify-center py-8">
      <div className="flex items-center gap-2">
        <EggIcon className="size-8" />
        <h1 className="text-2xl font-bold text-primary">메추리알</h1>
      </div>
    </header>
  );
}
