import { Modal } from '@mantine/core';
import report from '@/assets/svg/Guide on Assessment Scale and Score System 1.svg';
import Image from 'next/image';

export default function DoubleMaterialityPopUp({ opened, close }) {
  return (
    <>
      <Modal
        opened={opened}
        onClose={close}
        centered
        size="100rem"
        // fullScreen
        className=""
        transitionProps={{ transition: "fade", duration: 800 }}
      // withCloseButton={false}
      >
        <Image src={report} alt="Guide on Assessment Scale and Score System" className='w-full' />
      </Modal>
    </>
  )
}
