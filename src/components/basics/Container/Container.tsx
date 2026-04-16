import React from "react";

type ContainerProps = {
  children: React.ReactNode;
  element?: React.ReactNode;
  title?: string;
};
export function Container({ children, title, element }: ContainerProps) {
  return (
    <div className="mx-auto h-fit min-h-0 w-full rounded-lg bg-white px-4 pt-2 shadow-lg">
      {title && (
        <>
          <div className="flex items-center justify-between">
            <h1 className="p-2 px-4 text-2xl font-bold">{title}</h1>
            {element && element}
          </div>
          <hr className="mb-4" />
        </>
      )}
      <div className="w-full p-4 pb-6">{children}</div>
    </div>
  );
}
