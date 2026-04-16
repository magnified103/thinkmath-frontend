import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import { useForm } from "react-hook-form";
import { useIntl } from "react-intl";
import { twMerge } from "tailwind-merge";
import { z } from "zod";
import { signUp } from "@/actions/server/auth";
import {
  ButtonSubmit,
  Form,
  FormControl,
  Input,
  InputPassword,
} from "@/components/basics";
import { SEVER_ACTION_KIND } from "@/constants";
import { showError, showMessageSuccess } from "@/utils";
import { SignInWithGoogle } from "../SignIn/SignInWithGoogle";

type CreateAccountProps = {
  className?: string;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
  onSuccessCallback: () => void;
  setEmail: React.Dispatch<React.SetStateAction<string>>;
};

const MAX_CHARACTER_PASSWORD = 32;

function CreateAccount({
  className,
  setLoading,
  onSuccessCallback,
  setEmail,
}: CreateAccountProps) {
  const intl = useIntl();
  const schemaSignUp = z
    .object({
      email: z
        .string()
        .min(1, intl.formatMessage({ id: "common.validate.required" }))
        .email(intl.formatMessage({ id: "common.validate.email" })),
      password: z
        .string()
        .min(1, intl.formatMessage({ id: "common.validate.required" }))
        .max(
          MAX_CHARACTER_PASSWORD,
          intl.formatMessage({ id: "common.validate.max_password" })
        )
        .refine(value => /[A-Z]/.test(value), {
          message: intl.formatMessage({
            id: "common.validate.required_uppercase",
          }),
        })
        .refine(value => /\d/.test(value), {
          message: intl.formatMessage({
            id: "common.validate.required_number",
          }),
        })
        .refine(value => /[a-z]/.test(value), {
          message: intl.formatMessage({
            id: "common.validate.required_lowercase",
          }),
        })
        .refine(value => !/\s/.test(value), {
          message: intl.formatMessage({
            id: "common.validate.no_space",
          }),
        })
        .refine(value => /[!@#$%^&*(),.?":{}|<>]/.test(value), {
          message: intl.formatMessage({
            id: "common.validate.special_character",
          }),
        }),
      confirmPassword: z
        .string()
        .min(1, intl.formatMessage({ id: "common.validate.required" })),
    })
    .refine(data => data.password === data.confirmPassword, {
      message: intl.formatMessage({
        id: "common.validate.confirm_password",
      }),
      path: ["confirmPassword"],
    });
  const form = useForm({
    resolver: zodResolver(schemaSignUp),
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const handlePasswordChange = (
    e: React.ChangeEvent<any>,
    fieldName: "password" | "confirmPassword"
  ) => {
    const value = e.target.value;
    const cleanValue = value.replace(/\s/g, "");

    e.target.value = cleanValue;

    form.setValue(fieldName, cleanValue, { shouldValidate: true });
  };

  const handleCreateAccount = async () => {
    const isValid = await form.trigger();

    if (!isValid) {
      return;
    }

    try {
      setLoading(true);
      const values = form.getValues();
      const res = await signUp(values);

      if (res?.kind === SEVER_ACTION_KIND.OK) {
        setEmail(values.email);
        showMessageSuccess(
          intl.formatMessage({
            id: "common.message.success",
          })
        );
        onSuccessCallback?.();
      } else {
        showError(
          intl.formatMessage({
            id: "common.errors.500",
          })
        );
      }
    } catch (error: any) {
      showError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={twMerge(className)}>
      <div className="flex w-full flex-col items-center">
        <span className="my-6 text-3xl font-semibold text-deepSkyBlue">
          {intl.formatMessage({ id: "sign_up.title" })}
        </span>
        <div className="flex h-[324px] w-full flex-col">
          <Form form={form} className="w-full">
            <FormControl
              name="email"
              label={
                <span className="text-xl font-medium">
                  {intl.formatMessage({ id: "sign_up.label.email" })}
                </span>
              }
            >
              <Input
                placeholder={intl.formatMessage({
                  id: "sign_up.placeholder.email",
                })}
              />
            </FormControl>
            <FormControl
              name="password"
              label={
                <span className="text-xl font-medium">
                  {intl.formatMessage({ id: "sign_up.label.password" })}
                </span>
              }
            >
              <InputPassword
                placeholder={intl.formatMessage({
                  id: "sign_up.placeholder.password",
                })}
                onInput={e => handlePasswordChange(e, "password")}
              />
            </FormControl>
            <FormControl
              name="confirmPassword"
              label={
                <span className="text-xl font-medium">
                  {intl.formatMessage({ id: "sign_up.label.confirm_password" })}
                </span>
              }
            >
              <InputPassword
                placeholder={intl.formatMessage({
                  id: "sign_up.placeholder.confirm_password",
                })}
                onInput={e => handlePasswordChange(e, "confirmPassword")}
              />
            </FormControl>
          </Form>
        </div>
      </div>
      <div className="flex w-full flex-col items-center gap-4">
        <ButtonSubmit
          className="w-full bg-amberGold py-3"
          classNameText="text-black"
          name={intl.formatMessage({ id: "common.button.sign_up" })}
          onClick={handleCreateAccount}
        />

        <SignInWithGoogle />
      </div>
    </div>
  );
}

export { CreateAccount };
