import type { ReactNode } from 'react';

type Props = {
  children: ReactNode;
};

async function RoundLayout({ children }: Props) {
  return (
    <main className="flex w-full flex-col items-center before:absolute before:left-0 before:top-0 before:-z-10 before:h-[136%] before:w-full before:bg-[url('/background.png')] before:opacity-5">
      <div className="w-full">{children}</div>
    </main>
  );
}

export default RoundLayout;
