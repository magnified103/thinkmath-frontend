"use client";
import type { TextareaHTMLAttributes } from "react";
import type { ControllerRenderProps } from "react-hook-form";
import React, { useCallback, useState } from "react";

import { twMerge } from "tailwind-merge";

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> &
  Partial<ControllerRenderProps> & {
    sizeClass?: string;
    fontClass?: string;
    rounded?: string;
    enableLatexLineBreak?: boolean;
  };

const Textarea = ({
  ref,
  className = "",
  children,
  enableLatexLineBreak = false,
  onKeyDown,
  onChange,
  value,
  ...args
}: TextareaProps & { ref?: React.RefObject<HTMLTextAreaElement | null> }) => {
  const [textValue, setTextValue] = useState(value || "");

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setTextValue(e.target.value);
      if (onChange) {
        onChange(e);
      }
    },
    [onChange]
  );

  return (
    <textarea
      ref={ref}
      className={twMerge(
        "block w-full text-lg rounded-2xl border-[1px] px-4 py-3 focus-visible:!outline-none",
        "border-neutral-200 focus:border-primary-300",
        "bg-[#FFF8E6]",
        "focus:!border-amberGold focus:!ring focus:!ring-amberGold focus:!ring-opacity-50",
        className
      )}
      rows={4}
      value={value !== undefined ? value : textValue}
      onChange={handleChange}
      {...args}
    >
      {children}
    </textarea>
  );
};

Textarea.displayName = "Textarea";

export { Textarea };
