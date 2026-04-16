import Image from 'next/image';
import { Modal } from '@/components/basics';

type MetadataPreviewProps = {
  urls: string[];
  onClose?: () => void;
};

export function MetadataPreview({ urls, onClose }: MetadataPreviewProps) {
  return (
    <Modal
      isOpen={urls.length > 0}
      onClose={() => {
        urls.length = 0;
        onClose && onClose();
      }}
    >
      <div className="flex flex-col gap-2 p-5">
        {urls.map(url => (
          <div key={url}>
            {/**
              * TODO: set image width full and height auto
              */}
            <div className="relative aspect-video h-auto w-full">
              <Image
                src={url}
                alt="metadata preview"
                fill
                style={{ objectFit: 'contain' }}
                sizes="100vw"
              />
            </div>
          </div>
        ))}
      </div>
    </Modal>
  );
}
