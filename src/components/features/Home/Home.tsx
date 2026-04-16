'use client';

import { Button, Tooltip } from '@heroui/react';

function Home() {
  return (
    <Tooltip
      content={<div className="bg-red-300">xin chao</div>}
      isOpen
      classNames={{
        base: ['before:bg-neutral-900 dark:before:bg-neutral-500'],
      }}
    >
      <Button className="bg-black text-white"> Hover me</Button>
    </Tooltip>
  );
}

export { Home };
