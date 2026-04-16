import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import { useForm } from 'react-hook-form';
import { useIntl } from 'react-intl';
import { twMerge } from 'tailwind-merge';
import { z } from 'zod';
import { forgotPassword } from '@/actions/server/auth/forgotPassword';
import {
  ButtonSubmit,
  Form,
  FormControl,
  Input,
} from '@/components/basics';
import { SEVER_ACTION_KIND } from '@/constants';
import { showError, showMessageSuccess } from '@/utils';

type Props = {
  className?: string;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
  onSuccessCallback: (email: string) => void;
};

function EnterEmail({
  className,
  setLoading,
  onSuccessCallback,
}: Props) {
  const intl = useIntl();

  const schema = z
    .object({
      email: z
        .string()
        .min(1, intl.formatMessage({ id: 'common.validate.required' }))
        .email(intl.formatMessage({ id: 'common.validate.email' })),
    });

  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      email: '',
    },
  });

  const handleSubmit = async () => {
    const isValid = await form.trigger();

    if (!isValid) {
      return;
    }

    try {
      setLoading(true);
      const { email } = form.getValues();
      const res = await forgotPassword(email);

      if (res?.kind === SEVER_ACTION_KIND.OK) {
        showMessageSuccess(
          intl.formatMessage({
            id: 'common.message.success',
          }),
        );
        onSuccessCallback?.(email);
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
    <div className={twMerge(className)}>
      <div className="flex w-full flex-col items-center">
        <span className="my-6 text-3xl font-semibold text-deepSkyBlue">
          {intl.formatMessage({ id: 'forgot_password.title' })}
        </span>
        <div className="flex h-[324px] w-full flex-col">
          <Form form={form} className="w-full">
            <FormControl
              name="email"
            >
              <Input
                placeholder={intl.formatMessage({
                  id: 'forgot_password.email_placeholder',
                })}
              />
            </FormControl>
            <p>
              <span className="text-red-600">*</span>
              {intl.formatMessage({ id: 'forgot_password.send_email_note' })}
            </p>
          </Form>
        </div>
      </div>
      <div className="flex w-full flex-col items-center gap-4">
        <ButtonSubmit
          className="w-full bg-amberGold py-3"
          classNameText="text-black"
          name={intl.formatMessage({ id: 'forgot_password.send_email_button' })}
          onClick={handleSubmit}
        />
      </div>
    </div>
  );
}

export { EnterEmail };
