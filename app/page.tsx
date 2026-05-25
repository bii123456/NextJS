import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-100 dark:bg-black">
      <main className="flex flex-col items-center gap-6 rounded-2xl bg-white p-10 shadow-lg dark:bg-zinc-900">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={120}
          height={30}
          priority
        />
        <h1 className="text-3xl font-bold text-black dark:text-white">Hello Huy keke 😄</h1>

        <p className="text-zinc-600 dark:text-zinc-400">Welcome to your first NextJS app.</p>

        <button className="rounded-full bg-black px-6 py-3 text-white transition hover:bg-zinc-800 dark:bg-white dark:text-black">
          Get Started
        </button>

        {/* Thêm Link điều hướng */}
        <div className="flex flex-col gap-2 mt-4">
          <Link href="/Posts" className="text-blue-600 hover:underline">
            Tới danh sách Posts
          </Link>
          <Link href="/Posts/123" className="text-blue-600 hover:underline">
            Tới Post 123
          </Link>
        </div>
      </main>
    </div>
  );
}
