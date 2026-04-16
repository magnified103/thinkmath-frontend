import Image from 'next/image';
import { mascot } from '@/assets/icons/svgMascot';
import { Question } from '@/components/basics';

type MyQuestionProps = {
  title?: string;
  currentQuestion?: string;
  imageMascot?: string;
};

const MyQuestion = ({
  title = '',
  currentQuestion = '05',
  imageMascot = mascot.STRONG,
}: MyQuestionProps) => {
  const time = {
    targetTime: 1740586392936,
    toTime: 1740744492936,
  };
  const contentQ = ' Temporibus earum voluptatum repellat debitis commodi.';
  const choice = [
    {
      id: '9f44236c-c6b9-4d86-902a-28112767189b',
      choice: 'quam',
      image: 'https://www.alecia-sporer.co/#aliquam',
    },
    {
      id: '9f44236c-c6b9-4d86-902a-28112767189b',
      choice: 'quam',
      image: 'https://www.alecia-sporer.co/#aliquam',
    },
    {
      id: '9f44236c-c6b9-4d86-902a-28112767189b',
      choice: 'quam',
      image: 'https://www.alecia-sporer.co/#aliquam',
    },
    {
      id: '9f44236c-c6b9-4d86-902a-28112767189b',
      choice: 'quam',
      image: 'https://www.alecia-sporer.co/#aliquam',
    },
  ];
  return (
    <>
      <Question
        title={title}
        currentQuestion={currentQuestion}
        imageMascot={(
          <Image
            src={mascot.INVENTED}
            alt="question"
            priority
            className="absolute right-20 w-3/5 -translate-y-1/2"
          />
        )}
        hasFlag
      />
      {/* <QUploadAnswer
        time={time}
        imageMascot={(
          <Image
            src={mascot.INVENTED}
            alt="question"
            priority
            className="absolute right-20 w-3/5 -translate-y-1/2"
          />
        )}
        order={3}
        questionClassName="w-full"
        onNext={() => { }}
        onBack={() => { }}
        questionContent={contentQ}
        onCompleteTime={() => { }}
        totalQuestion={4}
      /> */}
    </>
  );
};

export { MyQuestion };
