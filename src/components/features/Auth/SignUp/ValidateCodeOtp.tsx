import { zodResolver } from '@hookform/resolvers/zod';
import React, { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { useIntl } from 'react-intl';
import { twMerge } from 'tailwind-merge';
import { z } from 'zod';
import { resendCodeOtp, validateCodeOtp } from '@/actions/server/auth';
import { ButtonSubmit, Form, FormControl, Input } from '@/components/basics';
import { SEVER_ACTION_KIND } from '@/constants';
import { useCountDown } from '@/hooks';
import { showError, showMessageSuccess } from '@/utils';

type ValidateCodeOtpProps = {
  email: string;
  className?: string;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
  onSuccessCallback: (code: string) => void;
  title?: string;
  isForgotPassword?: boolean;
};

const SEND_OTP_COUNTDOWN = 120 * 1000; // 60s

function ValidateCodeOtp({
  email,
  className,
  setLoading,
  onSuccessCallback,
  title = 'sign_up.title',
  isForgotPassword = false,
}: ValidateCodeOtpProps) {
  const intl = useIntl();
  const countDownControl = useCountDown({ timeout: SEND_OTP_COUNTDOWN });
  const timeInSeconds = useMemo(
    () => countDownControl.currTime / 1000,
    [countDownControl],
  );
  const schemaValidate = z.object({
    code: z
      .string()
      .min(1, intl.formatMessage({ id: 'common.validate.required' }))
      .max(6, intl.formatMessage({ id: 'common.validate.max_otp' })),
  });

  const form = useForm({
    resolver: zodResolver(schemaValidate),
    defaultValues: {
      code: '',
    },
  });

  useEffect(() => {
    countDownControl.start();
  }, [countDownControl]);

  const handleValidateCodeOtp = async () => {
    const isValid = await form.trigger();

    if (!isValid) {
      return;
    }

    if (isForgotPassword) {
      const { code } = form.getValues();
      onSuccessCallback?.(code);
      return;
    }

    try {
      setLoading(true);

      const values = form.getValues();

      const res = await validateCodeOtp(values.code);

      if (res?.kind === SEVER_ACTION_KIND.OK) {
        showMessageSuccess(
          intl.formatMessage({
            id: 'common.message.success',
          }),
        );
        onSuccessCallback?.(values.code);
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

  const handleResendOtp = async () => {
    setLoading(true);
    await resendCodeOtp(email);
    setLoading(false);
    countDownControl.restart();
  };

  const handleTimeCountdown = (time: number): string => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return time > 59
      ? `${minutes.toString().padStart(2, '0')}:${seconds
        .toString()
        .padStart(2, '0')}`
      : `00:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className={twMerge('flex flex-col justify-between', className)}>
      <div className="flex w-full flex-col items-center">
        <span className="my-6 text-3xl font-semibold text-deepSkyBlue">
          {intl.formatMessage({
            id: title,
          })}
        </span>
        <div className="mb-6 flex w-full flex-col rounded-lg border p-5">
          <span className="text-center font-semibold">
            {intl.formatMessage({
              id: 'sign_up.desc.sended_email',
            })}
            {email}
          </span>
          <Form form={form} className="w-full">
            <FormControl
              name="code"
              label={(
                <span className="text-lg font-medium">
                  {intl.formatMessage({
                    id: 'sign_up.label.validate_code',
                  })}
                </span>
              )}
            >
              <Input
                placeholder={intl.formatMessage({
                  id: 'sign_up.placeholder.validate_code',
                })}
              />
            </FormControl>
          </Form>
        </div>
      </div>
      <button
        type="button"
        className={`my-3 font-medium text-neutral-600 hover:cursor-pointer hover:text-neutral-700 hover:underline ${
          timeInSeconds > 0 && 'pointer-events-none'
        }`}
        onClick={handleResendOtp}
      >
        {timeInSeconds > 0
          ? `Resend verification code in ${handleTimeCountdown(timeInSeconds)}`
          : 'Resend verification code'}
      </button>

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

export { ValidateCodeOtp };
