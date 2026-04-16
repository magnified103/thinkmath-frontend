"use client";
import React, { useEffect, useRef, useState } from "react";
import { IoIosArrowBack } from "react-icons/io";
import { twMerge } from "tailwind-merge";
import { Modal } from "../Modal";
import { Input } from "./Input";

export type Option = {
  value: string | number;
  label: string;
};

export type CustomChangeProps = Record<string, any>;

export type InputSelectProps = {
  options: Option[];
  size?: "sm" | "md" | "lg";
  onChange?: (option: Option) => void;
  _custom?: boolean;
  customTitle?: string;
  onCustomChange?: (value: CustomChangeProps) => void;
  customPlaceholder?: string;
  placeholder?: string;
  value?: string | number;
  render?: (callbacks: {
    onCustomChange: (value: CustomChangeProps) => void;
  }) => React.ReactNode;
  buttonClassName?: string;
} & Omit<React.HTMLProps<HTMLElement | HTMLButtonElement>, "size" | "value">;

export function InputSelect({
  options,
  onChange,
  placeholder,
  size = "md",
  buttonClassName,
  _custom = false,
  onCustomChange,
  customTitle,
  render,
  customPlaceholder,
  value,
  ...props
}: InputSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState<Option | null>(null);
  const [customCustomValue, setCustomValue] = useState("");
  const [customData, setCustomData] = useState<CustomChangeProps>({});
  const [modal, setModal] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleOptionClick = (option: Option) => {
    setSelectedOption(option);
    setIsOpen(false);
    if (onChange) {
      onChange(option);
    }
  };

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target as Node)
    ) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Sync selected option when external value or options change
  useEffect(() => {
    if (value === undefined || value === null || value === "") {
      setSelectedOption(null);
      return;
    }
    const found = options.find(opt => String(opt.value) === String(value));
    if (found && found !== selectedOption) {
      setSelectedOption(found);
    }
  }, [options, value, selectedOption]);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        ref={props.ref as any}
        type={"button" as any}
        className={twMerge(
          "flex w-full items-center justify-between rounded-xl border border-solid border-neutral-200 bg-[#FFF8E6] focus:!border-amberGold focus:!ring focus:!ring-amberGold focus:!ring-opacity-50 focus-visible:!outline-none",
          buttonClassName
        )}
        style={{
          padding:
            (size === "sm" && "0.2rem 1rem") ||
            (size === "md" && "0.75rem 1.5rem") ||
            (size === "lg" && "1rem 2rem") ||
            "0.75rem 1.5rem",
        }}
        onClick={toggleDropdown}
        {...props}
      >
        <span>{selectedOption ? selectedOption.label : placeholder || ""}</span>
        <div
          className={`transition-transform ${isOpen ? "-rotate-90" : ""}`}
          onClick={toggleDropdown}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              toggleDropdown();
            }
          }}
          role="button"
          tabIndex={0}
        >
          <IoIosArrowBack size={20} />
        </div>
      </button>

      {isOpen && (
        <div className="absolute inset-x-0 z-10 mt-2 max-h-60 w-full overflow-y-auto rounded-lg border border-gray-300 bg-white shadow-lg">
          {options.map(option => (
            <button
              type="button"
              key={option.value}
              className={`w-full cursor-pointer px-4 py-2 font-bold hover:bg-gray-200 ${
                selectedOption?.value === option.value
                  ? "bg-gray-100 font-bold"
                  : ""
              }`}
              onClick={() => handleOptionClick(option)}
            >
              {option.label}
            </button>
          ))}
          {_custom && (
            <button
              type="button"
              className="w-full cursor-pointer px-4 py-2 font-bold hover:bg-gray-200"
              onClick={() => setModal(true)}
            >
              Add more
            </button>
          )}
        </div>
      )}
      {modal && (
        <Modal
          onClose={() => {
            setModal(false);
            handleOptionClick({ value: "", label: "" });
            setCustomValue("");
          }}
          isOpen={modal}
        >
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold">{customTitle}</h2>
            <Input
              type="text"
              placeholder={customPlaceholder}
              value={customCustomValue}
              onChange={e => setCustomValue(e.target.value)}
            />

            {render &&
              render({
                onCustomChange: (value: CustomChangeProps) => {
                  setCustomData({
                    ...customData,
                    ...value,
                  });
                },
              })}
            <button
              type="button"
              className="rounded-xl bg-freshGreen px-6 py-2 font-bold text-white"
              onClick={() => {
                setSelectedOption({
                  value: "",
                  label: customCustomValue,
                });
                onCustomChange &&
                onCustomChange({
                  name: customCustomValue,
                  ...customData,
                });
                setModal(false);
                setCustomValue("");
              }}
            >
              Save
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}
