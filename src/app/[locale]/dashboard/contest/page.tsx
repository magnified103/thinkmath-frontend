import { Contest as ContestPage } from '@/components';
import { TitleBar } from '@/components/basics/Layout/TittleBar';

export const metadata = {
  title: 'ThinkMath - Contest',
};

function Contest() {
  return (
    <>
      <TitleBar title="My Contest" backHref="/dashboard/contests" />
      <div className="flex w-4/5">
        <ContestPage />
      </div>
    </>
  );
}

export default Contest;
