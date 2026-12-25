'use client'

import Link from 'next/link';
import { useEffect } from 'react';
import { basePath } from '@/lib/shared';

export default function HomePage() {
  useEffect(() => {
    setTimeout(() => {
      console.log('跳转到文档首页');
      window.location.href = `${basePath}/docs`;
    }, 0);
  }, []);
  return (
    <div className="flex flex-col justify-center text-center flex-1">
      <h1 className="text-2xl font-bold mb-4">
        正在跳转到
        <Link href="/docs" className="font-medium underline">
          文档首页
        </Link>
      </h1>
    </div>
  );
}
