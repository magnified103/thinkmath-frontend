'use client';

import { useRouter } from "next/navigation";
import React from "react";

const BackButton = () => {
  const router = useRouter();

  return (
    <button
      type="button"
      className="mt-4 self-start rounded-2xl bg-amberGold px-5 py-1 hover:bg-freshGreen hover:text-white"
      onClick={() => {
        router.back();
      }}
    >
      Back
    </button>
  );
};

export { BackButton };
