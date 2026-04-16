import type { TextareaProps } from "flowbite-react";
import type { FormEvent, MutableRefObject, Ref } from "react";
import { Textarea } from "flowbite-react";
import { useLayoutEffect, useRef } from "react";
import { twMerge } from "tailwind-merge";

type AutoResizeTextareaProps = Omit<TextareaProps, "ref"> & {
  ref?: Ref<HTMLTextAreaElement>;
};

const AutoResizeTextarea = ({ ref, ...props }: AutoResizeTextareaProps) => {
  const localRef = useRef<HTMLTextAreaElement | null>(null);

  const setRefs = (node: HTMLTextAreaElement | null) => {
    localRef.current = node;
    if (typeof ref === "function") {
      ref(node);
    } else if (ref && typeof ref === "object") {
      (ref as MutableRefObject<HTMLTextAreaElement | null>).current = node;
    }
  };

  const resize = () => {
    const el = localRef.current;
    if (!el) {
      return;
    }
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  };

  useLayoutEffect(() => {
    resize();
  }, [props.value]);

  const handleInput = (e: FormEvent<HTMLTextAreaElement>) => {
    resize();
    props.onInput?.(e);
  };

  return (
    <Textarea
      {...props}
      ref={setRefs}
      onInput={handleInput}
      className={twMerge(
        "resize-none overflow-hidden max-h-80 overflow-y-auto",
        props.className
      )}
      rows={props.rows ?? 4}
    />
  );
};

export default AutoResizeTextarea;
