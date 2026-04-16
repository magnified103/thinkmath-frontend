'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useIntl } from 'react-intl';
import { Modal } from '@/components/basics';
import { APP_ROUTERS, ROLE } from '@/constants';
import { useProfileDetailStore } from '@/stores';
import { UpdateInfo } from '../SignUp/UpdateInfo';

const FirstUpdateUser = () => {
  const intl = useIntl();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState<boolean>(true);
  const { user } = useProfileDetailStore();

  const onUpdateInfoSuccess = () => {
    if (user?.role === ROLE.ADMIN || user?.role === ROLE.TEACHER) {
      router.push(APP_ROUTERS.TEACHER_LIST_CONTEST);
    } else {
      router.push(APP_ROUTERS.DASHBOARD_CONTESTS);
    }
  };
  return (
    <Modal
      isOpen={isOpen}
      allowExit={false}
      maskCloseable={false}
      onClose={() => setIsOpen(false)}
      titleClassName="text-2xl font-semibold px-6 py-3"
      containerClassName="w-[70vw] max-md:w-[90vw] min-w-[350px]"
      dialogPanelClassName="max-h-[80vh] max-md:max-h-[70vh] md:w-full p-0"
      parentClassName="max-h-[calc(80vh-88px)] max-md:max-h-[calc(70vh-88px)] overflow-auto text-center m-auto p-6 pt-0"
      loading={loading}
      hasSeparate
      title={intl.formatMessage({ id: 'sign_up.modal.title' })}
    >
      <UpdateInfo
        setLoading={setLoading}
        onSuccessCallback={onUpdateInfoSuccess}
      />
    </Modal>
  );
};

export { FirstUpdateUser };
