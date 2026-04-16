'use client';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { LoadingContainer } from '@/components/basics/LoadingContainer';
import { ChangePassword } from '@/components/features/Auth/ForgotPassword/ChangePassword';
import { EnterEmail } from '@/components/features/Auth/ForgotPassword/EnterEmail';
import { ValidateCodeOtp } from '@/components/features/Auth/SignUp/ValidateCodeOtp';

const STEPS = {
  FORGOT_PASSWORD: 1,
  VALIDATE_OTP: 2,
  CHANGE_PASSWORD: 3,
};

function ForgotPassword() {
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<number>(STEPS.FORGOT_PASSWORD);
  const [email, setEmail] = useState<string>('');
  const [code, setCode] = useState<string>('');
  const router = useRouter();

  const onEnterEmailSuccess = (email: string) => {
    setEmail(email);
    setStep(STEPS.VALIDATE_OTP);
  };

  const onValidateOtpSuccess = (code: string) => {
    setCode(code);
    setStep(STEPS.CHANGE_PASSWORD);
  };

  const onChangPasswordSuccess = () => {
    console.log('Change password success');
    router.push('/auth');
  };

  return (
    <LoadingContainer loading={loading} className="w-full">
      {step === STEPS.FORGOT_PASSWORD && (
        <EnterEmail
          onSuccessCallback={onEnterEmailSuccess}
          setLoading={setLoading}
        />
      )}

      {step === STEPS.VALIDATE_OTP && (
        <ValidateCodeOtp
          email={email}
          setLoading={setLoading}
          onSuccessCallback={onValidateOtpSuccess}
          title="forgot_password.change_password"
          isForgotPassword
        />
      )}

      {step === STEPS.CHANGE_PASSWORD && (
        <ChangePassword
          email={email}
          code={code}
          setLoading={setLoading}
          onSuccessCallback={onChangPasswordSuccess}
        />
      )}
    </LoadingContainer>
  );
}

export { ForgotPassword };
