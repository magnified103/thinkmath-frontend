import { axiosClientInstance } from '@/services';

export async function signIn(data: {
  emailOrUsername: string;
  password: string;
}) {
  const res = await axiosClientInstance.post('/api/auth/signin', data);
  return res;
}
