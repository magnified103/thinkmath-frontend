"use client";

import type React from "react";
import Image from "next/image";
import { useState } from "react";
import { useIntl } from "react-intl";
import { logo } from "@/assets/icons/logo";
import { GroupButton } from "@/components/basics";
import { ForgotPassword } from "@/components/features/Auth/ForgotPassword/ForgotPassword";
import { SelectLanguage, SignIn } from "./SignIn";
import { SignUp } from "./SignUp";

const MODE = {
  SIGN_UP: "signUp",
  SIGN_IN: "signIn",
};

function AuthPage({
  isForgotPassword = false,
}: {
  isForgotPassword?: boolean;
}) {
  const intl = useIntl();
  const [mode, setMode] = useState<string>(MODE.SIGN_IN);
  const optionMode = [
    {
      label: intl.formatMessage({ id: "sign_up.label.sign_up" }),
      value: MODE.SIGN_UP,
    },
    {
      label: intl.formatMessage({ id: "sign_in.label.sign_in" }),
      value: MODE.SIGN_IN,
    },
  ];

  const handleChangeMode = (value: React.ChangeEvent<HTMLInputElement>) => {
    if (!isForgotPassword) {
      setMode(value.target.value);
    }
  };

  return (
    <div className="flex h-full flex-col items-center justify-between py-14">
      <Image src={logo.SIMPLE} alt="Logo" />
      <SelectLanguage />
      <GroupButton
        value={mode}
        options={optionMode}
        onChange={handleChangeMode}
        classNameContainer="mt-4"
      />
      {!isForgotPassword && mode === MODE.SIGN_IN && <SignIn />}
      {!isForgotPassword && mode === MODE.SIGN_UP && <SignUp />}
      {isForgotPassword && <ForgotPassword />}
    </div>
  );
}

export { AuthPage };
