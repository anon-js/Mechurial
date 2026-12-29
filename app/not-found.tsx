'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function NotFound() {
  const router = useRouter();
  const [seconds, setSeconds] = useState(3);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => prev - 1);
    }, 1000);

    const redirect = setTimeout(() => {
      router.replace('/');
    }, 3000);

    return () => {
      clearInterval(timer);
      clearTimeout(redirect);
    };
  }, [router]);

  return (
    <div className="mx-auto flex flex-1 flex-col items-center justify-center gap-4 text-center">
      <h2 className="text-xl font-bold text-foreground">
        페이지를 찾을 수 없습니다
      </h2>
      <p className="text-sm text-muted-foreground">
        {seconds > 0
          ? `${seconds}초 후 메인 화면으로 이동합니다.`
          : '이동 중...'}
      </p>
      <Link
        href="/"
        className="rounded-lg bg-foreground px-4 py-2 text-sm text-background"
      >
        바로 이동하기
      </Link>
    </div>
  );
}
