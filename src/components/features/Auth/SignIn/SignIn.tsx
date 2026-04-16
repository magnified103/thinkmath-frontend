"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

import { useForm } from "react-hook-form";
import { useIntl } from "react-intl";
import { z } from "zod";
import { signIn } from "@/actions/server/auth/signIn";
import { getPersonalInfo } from "@/actions/server/user";
import {
  ButtonSubmit,
  Form,
  FormControl,
  Input,
  InputPassword,
} from "@/components/basics";
import { LoadingContainer } from "@/components/basics/LoadingContainer";
import { APP_ROUTERS, ROLE, SEVER_ACTION_KIND } from "@/constants";
import { useProfileDetailStore } from "@/stores";
import { showError, showMessageSuccess } from "@/utils";
import { SignInWithGoogle } from "./SignInWithGoogle";

function SignIn() {
  const intl = useIntl();
  const router = useRouter();
  const { setUser } = useProfileDetailStore();
  const [loading, setLoading] = useState(false);

  const schemaSignIn = z.object({
    emailOrUsername: z
      .string()
      .min(1, intl.formatMessage({ id: "common.validate.required" })),
    password: z
      .string()
      .min(1, intl.formatMessage({ id: "common.validate.required" })),
    // .max(32, intl.formatMessage({ id: "common.validate.max_password" }))
    // .refine((value) => /[A-Z]/.test(value), {
    //   message: intl.formatMessage({
    //     id: "common.validate.required_uppercase",
    //   }),
    // })
    // .refine((value) => /\d/.test(value), {
    //   message: intl.formatMessage({ id: "common.validate.required_number" }),
    // }),
  });

  const form = useForm({
    resolver: zodResolver(schemaSignIn),
    defaultValues: {
      emailOrUsername: "",
      password: "",
    },
  });

  const handleFirstValidateOtp = () => {
    router.push(
      `${APP_ROUTERS.FIRST_VALIDATE_OTP}?email=${form.getValues(
        "emailOrUsername"
      )}`
    );
  };

  console.log();
  const handleSubmit = async () => {
    const isValid = await form.trigger();

    if (!isValid) {
      return;
    }

    try {
      setLoading(true);
      const values = form.getValues();
      await signIn(values);
      showMessageSuccess(
        intl.formatMessage({
          id: "common.message.success",
        })
      );
      const userInfo = await getPersonalInfo();
      if (userInfo?.kind === SEVER_ACTION_KIND.OK) {
        setUser(userInfo.data);
      }
      if (
        userInfo.data?.role === ROLE.ADMIN ||
        userInfo.data?.role === ROLE.TEACHER
      ) {
        router.push(APP_ROUTERS.TEACHER_LIST_CONTEST);
      } else {
        router.push(APP_ROUTERS.DASHBOARD_CONTESTS);
      }
    } catch (error: any) {
      if (error.status === 401) {
        handleFirstValidateOtp();
        return;
      }
      showError(error.response.data.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <LoadingContainer loading={loading} className="w-full">
      <div className="flex w-full flex-col items-center">
        <span className="my-6 text-3xl font-semibold text-deepSkyBlue">
          {intl.formatMessage({ id: "sign_in.title" })}
        </span>
        <div className="flex h-[324px] w-full flex-col">
          <Form form={form} className="w-full">
            <FormControl
              name="emailOrUsername"
              label={
                <span className="text-xl font-medium">
                  {intl.formatMessage({ id: "sign_in.label.email" })}
                </span>
              }
            >
              <Input
                placeholder={intl.formatMessage({
                  id: "sign_in.place_holder.email",
                })}
              />
            </FormControl>
            <FormControl
              name="password"
              label={
                <span className="text-xl font-medium">
                  {intl.formatMessage({ id: "sign_in.label.password" })}
                </span>
              }
            >
              <InputPassword
                placeholder={intl.formatMessage({
                  id: "sign_in.place_holder.password",
                })}
              />
            </FormControl>
          </Form>
          <Link href="/auth/forgot-password">
            <span className="text-center text-xl text-deepSkyBlue hover:text-titlefield">
              {intl.formatMessage({ id: "sign_in.desc.forgot_password" })}
            </span>
          </Link>
        </div>
      </div>
      <div className="flex w-full flex-col items-center gap-4 text-black">
        <ButtonSubmit
          className="w-full bg-amberGold py-3"
          classNameText="text-black"
          name={intl.formatMessage({ id: "common.button.sign_in" })}
          onClick={handleSubmit}
        />
        <SignInWithGoogle />
      </div>
    </LoadingContainer>
  );
}

export { SignIn };
