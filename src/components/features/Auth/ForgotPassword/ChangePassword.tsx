import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import { useForm } from 'react-hook-form';
import { useIntl } from 'react-intl';
import { twMerge } from 'tailwind-merge';
import { z } from 'zod';
import { resetPassword } from '@/actions/server/auth/forgotPassword';
import { ButtonSubmit, Form, FormControl, InputPassword } from '@/components/basics';
import { SEVER_ACTION_KIND } from '@/constants';
import { showError, showMessageSuccess } from '@/utils';

type Props = {
  email: string;
  code: string;
  className?: string;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
  onSuccessCallback: () => void;
};

const MAX_CHARACTER_PASSWORD = 32;

function ChangePassword({
  email,
  code,
  className,
  setLoading,
  onSuccessCallback,
}: Props) {
  const intl = useIntl();
  const schemaValidate = z.object({
    password: z
      .string()
      .min(1, intl.formatMessage({ id: 'common.validate.required' }))
      .max(
        MAX_CHARACTER_PASSWORD,
        intl.formatMessage({ id: 'common.validate.max_password' }),
      )
      .refine(value => /[A-Z]/.test(value), {
        message: intl.formatMessage({
          id: 'common.validate.required_uppercase',
        }),
      })
      .refine(value => /\d/.test(value), {
        message: intl.formatMessage({
          id: 'common.validate.required_number',
        }),
      })
      .refine(value => /[!@#$%^&*(),.?":{}|<>]/.test(value), {
        message: intl.formatMessage({
          id: 'common.validate.special_character',
        }),
      }),
    confirmPassword: z
      .string()
      .min(1, intl.formatMessage({ id: 'common.validate.required' })),
  }).refine(data => data.password === data.confirmPassword, {
    message: intl.formatMessage({
      id: 'common.validate.confirm_password',
    }),
    path: ['confirmPassword'],
  });

  const form = useForm({
    resolver: zodResolver(schemaValidate),
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
  });

  const handleValidateCodeOtp = async () => {
    const isValid = await form.trigger();

    if (!isValid) {
      return;
    }

    try {
      setLoading(true);

      const values = form.getValues();
      const request = {
        email,
        otp: code,
        newPassword: values.password,
      };

      const res = await resetPassword(request);

      if (res?.kind === SEVER_ACTION_KIND.OK) {
        showMessageSuccess(
          intl.formatMessage({
            id: 'common.message.success',
          }),
        );
        onSuccessCallback?.();
      } else {
        showError(
          intl.formatMessage({
            id: 'common.errors.500',
          }),
        );
      }
    } catch {
      showError(
        intl.formatMessage({
          id: 'common.errors.500',
        }),
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={twMerge('flex flex-col justify-between', className)}>
      <div className="flex w-full flex-col items-center">
        <span className="my-6 text-3xl font-semibold text-deepSkyBlue">
          {intl.formatMessage({
            id: 'forgot_password.change_password',
          })}
        </span>
        <div className="mb-6 flex w-full flex-col rounded-lg border p-5">
          <span className="text-center font-semibold">
            {intl.formatMessage({
              id: 'forgot_password.change_password_note',
            })}
            {email}
          </span>
          <Form form={form} className="w-full">
            <FormControl
              name="password"
              label={(
                <span className="text-xl font-medium">
                  {intl.formatMessage({ id: 'sign_up.label.password' })}
                </span>
              )}
            >
              <InputPassword
                placeholder={intl.formatMessage({
                  id: 'sign_up.placeholder.password',
                })}
              />
            </FormControl>
            <FormControl
              name="confirmPassword"
              label={(
                <span className="text-xl font-medium">
                  {intl.formatMessage({ id: 'sign_up.label.confirm_password' })}
                </span>
              )}
            >
              <InputPassword
                placeholder={intl.formatMessage({
                  id: 'sign_up.placeholder.confirm_password',
                })}
              />
            </FormControl>
          </Form>
        </div>
      </div>
      <div className="flex w-full flex-col items-center gap-4">
        <ButtonSubmit
          className="w-full bg-amberGold py-3"
          classNameText="text-black"
          name={intl.formatMessage({
            id: 'common.button.submit',
          })}
          onClick={handleValidateCodeOtp}
        />
      </div>
    </div>
  );
}

export { ChangePassword };
