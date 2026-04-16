"use client";

import type { PropsWithChildren, ReactElement } from "react";
import type { TooltipProps } from "./Tooltip";

import { useCallback, useEffect, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Tooltip } from "./Tooltip";

type TooltipEllipsisProps = TooltipProps &
  PropsWithChildren & {
    text: string | ReactElement;
    wrapperClassName?: string;
    className?: string;
  };

const TooltipEllipsis = ({
  text,
  children,
  wrapperClassName,
  className,
  ...restProps
}: TooltipEllipsisProps) => {
  const [isTooltipVisible, setIsTooltipVisible] = useState<boolean>(false);
  const [isOverflow, setIsOverflow] = useState<boolean>(false);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  const checkOverflow = useCallback(() => {
    if (textRef.current && containerRef.current) {
      const hasOverflow =
        textRef.current.scrollWidth > containerRef.current.clientWidth;
      setIsOverflow(hasOverflow);
      return hasOverflow;
    }
    return false;
  }, []);

  useEffect(() => {
    checkOverflow();
  }, [text, children, checkOverflow]);

  useEffect(() => {
    const handleResize = () => {
      checkOverflow();
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [checkOverflow]);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (isOverflow) {
      setIsTooltipVisible(true);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setIsTooltipVisible(false);
  };

  const tooltipContent = text || children;

  return (
    <Tooltip
      isOpen={isTooltipVisible}
      content={tooltipContent}
      className={className}
      {...restProps}
    >
      <div
        ref={containerRef}
        className={twMerge(
          "relative overflow-hidden whitespace-nowrap pointer-events-none",
          wrapperClassName
        )}
      >
        <div
          ref={textRef}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className={twMerge(
            "transition-transform duration-500 ease-linear cursor-pointer pointer-events-auto",
            isOverflow && !isHovered ? "truncate" : "",
            isOverflow && isHovered ? "animate-marquee whitespace-nowrap" : ""
          )}
        >
          {children || text}
        </div>
      </div>
    </Tooltip>
  );
};

export { TooltipEllipsis };
