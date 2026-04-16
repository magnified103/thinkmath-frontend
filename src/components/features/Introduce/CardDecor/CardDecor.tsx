import { twMerge } from 'tailwind-merge';
import { CardHashtag } from './CardHashtag';
import { CardInfo } from './CardInfo';
import { CardSmartLink } from './CardSmartLink';
import { CardThinkMath } from './CardThinkMath';

type CardDecorProps = {
  className?: string;
};

function CardDecor({ className }: CardDecorProps) {
  return (
    <div className={twMerge('relative', className)}>
      <CardThinkMath className="absolute left-0 top-0" />
      <CardInfo className="absolute left-[166px] top-[148px] z-10" />
      <CardHashtag className="absolute left-4 top-[331px]" />
      <CardSmartLink className="absolute left-[169px] top-[512px] z-10" />
    </div>
  );
}

export { CardDecor };
