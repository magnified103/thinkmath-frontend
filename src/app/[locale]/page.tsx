import { redirect } from 'next/navigation';
import { Home } from '@/components';
import { APP_ROUTERS } from '@/constants';

export default async function HomePage() {
  redirect(APP_ROUTERS.AUTH);
  return <Home />;
}
