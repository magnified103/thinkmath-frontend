'use client';
import { useRouter } from 'next/navigation';
import { useIntl } from 'react-intl';
import { socialLogin } from '@/actions/server/auth';
import { ButtonSubmit } from '@/components/basics';

const SignInWithGoogle = () => {
  const intl = useIntl();
  const router = useRouter();

  const handleCreateAccount = async () => {
    const res = await socialLogin('google');
    if (res.data?.message) {
      router.push(res.data?.message);
    }
  };

  return (
    <ButtonSubmit
      className="w-full bg-blazeOrange py-3"
      name={intl.formatMessage({ id: 'common.button.sign_in_with_google' })}
      onClick={handleCreateAccount}
    />
  );
};

export { SignInWithGoogle };
