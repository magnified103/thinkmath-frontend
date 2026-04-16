"use client";
import type { TooltipProps as NTooltipProps } from "@nextui-org/react";
import type { ReactElement } from "react";

import { Tooltip as NTooltip } from "@nextui-org/react";
import React from "react";

export type TooltipProps = NTooltipProps & {
  children?: ReactElement;
  className?: string;
};

const Tooltip: React.FC<TooltipProps> = ({
  children,
  content,
  showArrow = true,
  className,
  ...restProps
}) => {
  return (
    <NTooltip
      content={content}
      showArrow={showArrow}
      className={className}
      classNames={{
        base: ["before:bg-neutral-900 dark:before:bg-neutral-500"],
      }}
      {...restProps}
    >
      <div className="w-full cursor-pointer">{children}</div>
    </NTooltip>
  );
};

export { Tooltip };
