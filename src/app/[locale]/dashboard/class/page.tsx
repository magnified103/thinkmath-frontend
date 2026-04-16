"use client";
import React from "react";
import { Class as ClassPage } from "@/components";
import { TitleBar } from "@/components/basics/Layout/TittleBar";

function Class() {
  return (
    <>
      <TitleBar title="My Classes" />
      <div className="flex min-h-screen w-[90%]">
        <ClassPage />
      </div>
    </>
  );
}

export default Class;
