import type { ReactNode } from "react";
import {
  Dialog,
  DialogPanel,
  DialogTitle,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import React, { Fragment } from "react";

import { twMerge } from "tailwind-merge";

import { CloseSvg, LoadingIcon } from "@/components";

export type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  title?: string;
  titleClassName?: string;
  maskCloseable?: boolean;
  dialogPanelClassName?: string;
  containerClassName?: string;
  parentClassName?: string;
  modalClassName?: string;
  loading?: boolean;
  hasSeparate?: boolean;
  allowExit?: boolean;
};

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  children,
  title,
  titleClassName,
  maskCloseable = true,
  dialogPanelClassName,
  containerClassName,
  modalClassName,
  parentClassName,
  loading = false,
  hasSeparate = false,
  allowExit = true,
}) => {
  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog
        className="relative z-[1000]"
        onClose={() => {
          if (maskCloseable) {
            onClose();
            return;
          }
          return null;
        }}
      >
        <div className={twMerge("fixed inset-0", modalClassName)}>
          <div className="flex min-h-full items-center justify-center bg-[#21252A]/60 p-4 text-center max-md:p-8">
            <div className={twMerge("relative", containerClassName)}>
              {loading && (
                <>
                  <div className="z-max absolute left-1/2 top-1/2 w-3 -translate-x-1/2 -translate-y-1/2">
                    <LoadingIcon />
                  </div>
                  <div className="z-max absolute size-full rounded-2xl bg-slate-500 opacity-30 dark:bg-slate-300"></div>
                </>
              )}
              <TransitionChild
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <DialogPanel
                  className={twMerge(
                    "md:w-[580px] transform rounded-2xl bg-white dark:bg-neutral-900 p-6 text-left align-middle shadow-xl transition-all",
                    dialogPanelClassName
                  )}
                >
                  {allowExit && (
                    <button
                      type="button"
                      className="absolute right-0 top-0 flex size-11 -translate-y-1/2 translate-x-1/2 cursor-pointer items-center justify-center rounded-full bg-orange-600"
                      onClick={() => {
                        !loading && onClose();
                      }}
                    >
                      <CloseSvg />
                    </button>
                  )}

                  {!!title && (
                    <DialogTitle
                      as="h3"
                      className={twMerge(
                        "text-lg font-medium leading-6 text-gray-900 dark:text-neutral-200",
                        titleClassName
                      )}
                    >
                      {title}
                    </DialogTitle>
                  )}
                  {hasSeparate && <div className="h-px w-full bg-black"></div>}
                  <div className={twMerge("mt-2", parentClassName)}>
                    {children}
                  </div>
                </DialogPanel>
              </TransitionChild>
            </div>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};
export { Modal };
