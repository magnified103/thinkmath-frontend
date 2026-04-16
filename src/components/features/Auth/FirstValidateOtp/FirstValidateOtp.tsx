'use client';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useState } from 'react';
import { useIntl } from 'react-intl';
import { mascot } from '@/assets/icons/svgMascot';
import { svgDecorate } from '@/assets/icons/svgsDecorate';
import { Modal } from '@/components/basics';
import { LoadingContainer } from '@/components/basics/LoadingContainer';
import { APP_ROUTERS, ROLE } from '@/constants';
import { useProfileDetailStore } from '@/stores';
import { UpdateInfo } from '../SignUp/UpdateInfo';
import { ValidateCodeOtp } from '../SignUp/ValidateCodeOtp';

const STEPS = {
  VALIDATE_OTP: 1,
  UPDATE_USER: 2,
};

const FirstValidateOtp = () => {
  const intl = useIntl();
  const params = useSearchParams();
  const email = params.get('email');
  const router = useRouter();
  const [step, setStep] = useState<number>(STEPS.VALIDATE_OTP);

  const [loading, setLoading] = useState(false);
  const { user } = useProfileDetailStore();

  const [isOpenModalUpdate, setIsOpenModalUpdate] = useState<boolean>(true);
  const [isOpenModalInfo, setIsOpenModalInfo] = useState<boolean>(false);

  const onValidateOtpSuccess = () => {
    setStep(STEPS.UPDATE_USER);
  };

  const handleCloseModalUpdate = () => {
    setIsOpenModalUpdate(false);
  };

  const handleCloseModalInfo = () => {
    setIsOpenModalInfo(false);
  };

  const handleNavigate = () => {
    if (user?.role === ROLE.ADMIN || user?.role === ROLE.TEACHER) {
      router.push(APP_ROUTERS.TEACHER_LIST_CONTEST);
    } else {
      router.push(APP_ROUTERS.DASHBOARD_CONTESTS);
    }
  };

  const onUpdateInfoSuccess = () => {
    setIsOpenModalUpdate(false);
    setIsOpenModalInfo(true);
    handleNavigate();
  };

  return (
    <LoadingContainer loading={loading} className="w-full">
      <Modal
        isOpen={isOpenModalUpdate}
        allowExit={false}
        maskCloseable={false}
        onClose={handleCloseModalUpdate}
        titleClassName="text-2xl font-semibold px-6 py-3"
        containerClassName="w-[70vw] max-md:w-[90vw] min-w-[350px]"
        dialogPanelClassName="max-h-[80vh] max-md:max-h-[70vh] md:w-full p-0"
        parentClassName="max-h-[calc(80vh-88px)] max-md:max-h-[calc(70vh-88px)] overflow-auto text-center m-auto p-6 pt-0"
        loading={loading}
        hasSeparate
        title={intl.formatMessage({ id: 'sign_up.modal.title' })}
      >
        {step === STEPS.VALIDATE_OTP && (
          <ValidateCodeOtp
            email={email ?? ''}
            setLoading={setLoading}
            onSuccessCallback={onValidateOtpSuccess}
          />
        )}
        {step === STEPS.UPDATE_USER && (
          <UpdateInfo
            setLoading={setLoading}
            onSuccessCallback={onUpdateInfoSuccess}
          />
        )}
      </Modal>

      <Modal
        isOpen={isOpenModalInfo}
        onClose={handleCloseModalInfo}
        loading={loading}
        maskCloseable={false}
        containerClassName="w-[50vw] max-md:w-[90vw] min-w-[350px]"
        dialogPanelClassName="p-0 max-h-[80vh] max-md:max-h-[70vh] md:w-full"
        parentClassName="max-h-[calc(80vh-88px)] max-md:max-h-[calc(70vh-88px)] text-center m-auto "
      >
        <div className="relative flex min-h-[300px] flex-col">
          <div className="absolute inset-0 flex -translate-y-1/2 items-center justify-center">
            <div>
              <Image
                src={svgDecorate.A_LETTER}
                width={86}
                height={100}
                alt=""
              />
            </div>
            <div>
              <Image src={mascot.HAPPY} width={286} height={338} alt="" />
            </div>
            <div className="flex flex-col gap-1">
              <Image
                src={svgDecorate.MAGNIFYING_GLASS}
                width={68}
                height={110}
                alt=""
              />
              <Image src={svgDecorate.PENCIL} width={76} height={45} alt="" />
            </div>
          </div>
          <span className="absolute bottom-14 m-auto w-full px-5 text-center text-2xl font-bold">
            {intl.formatMessage({
              id: 'sign_up.modal.desc.sign_up_success',
            })}
          </span>
          <button
            type="button"
            onClick={() => {
              if (user?.role === ROLE.ADMIN || user?.role === ROLE.TEACHER) {
                router.push(APP_ROUTERS.TEACHER_LIST_CONTEST);
              } else {
                router.push(APP_ROUTERS.DASHBOARD_CONTESTS);
              }
            }}
            className="absolute bottom-0 inline-block w-full rounded-b-2xl bg-amberGold py-3 text-center font-semibold hover:underline"
          >
            {intl.formatMessage({ id: 'sign_up.modal.desc.welcome' })}
          </button>
        </div>
      </Modal>
    </LoadingContainer>
  );
};

export { FirstValidateOtp };
