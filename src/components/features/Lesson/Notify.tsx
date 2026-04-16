"use client";
import Image from "next/image";
import React from "react";
import { useIntl } from "react-intl";
import brochure from "@/assets/images/lesson/brochure.png";
import { ImTexRender } from "@/components/basics";

type NotifyProps = {
  content: string;
};

const Notify = ({ content }: NotifyProps) => {
  const intl = useIntl();
  return (
    <div className="relative">
      <Image
        src={brochure}
        alt="Background"
        priority
        className="w-full object-contain"
      />
      <div className="absolute left-0 top-0 size-full">
        <div className="ml-10 h-full w-[70%] py-14 pt-7">
          <h2 className="pb-3 text-3xl font-bold">
            {intl.formatMessage({ id: "lesson.text.lesson_content" })}
          </h2>
          <div className="h-[calc(100%-50px)] rounded-3xl bg-[#F2EFEF] p-5">
            <div className="max-h-full overflow-y-auto">
              {/* <b>Sed ut perspiciatis</b> */}
              {/* <p> */}
              {/*  Lorem ipsum dolor, sit amet consectetur adipisicing elit. Et */}
              {/*  illo harum quo nostrum asperiores perspiciatis? Pariatur */}
              {/*  doloribus eos odio nostrum et sit ullam. Aperiam numquam */}
              {/*  voluptatibus facere dignissimos fugit exercitationem. */}
              {/* </p> */}
              {/* <b>Sed ut perspiciatis</b> */}
              {/* <p> */}
              {/*  Lorem ipsum dolor, sit amet consectetur adipisicing elit. Et */}
              {/*  illo harum quo nostrum asperiores perspiciatis? Pariatur */}
              {/*  doloribus eos odio nostrum et sit ullam. Aperiam numquam */}
              {/*  voluptatibus facere dignissimos fugit exercitationem. */}
              {/* </p> */}
              {/* <b>Sed ut perspiciatis</b> */}
              {/* <p> */}
              {/*  Lorem ipsum dolor, sit amet consectetur adipisicing elit. Et */}
              {/*  illo harum quo nostrum asperiores perspiciatis? Pariatur */}
              {/*  doloribus eos odio nostrum et sit ullam. Aperiam numquam */}
              {/*  voluptatibus facere dignissimos fugit exercitationem. */}
              {/* </p> */}
              <ImTexRender content={content} images={new Map()} />
            </div>
          </div>

          {/* <ButtonSubmit */}
          {/*  className="mt-4 rounded-3xl bg-amberGold px-2 py-3" */}
          {/*  name={intl.formatMessage({ id: "lesson.button.start_exercise" })} */}
          {/* /> */}
        </div>
      </div>
    </div>
  );
};

export { Notify };
