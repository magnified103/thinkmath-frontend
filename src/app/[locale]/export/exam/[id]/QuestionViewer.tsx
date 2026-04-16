'use client';
import type { QuestionDetailData } from '@/types';
import Image from 'next/image';
import { useState } from 'react';
import Attachment from '@/assets/icons/features/attachment.svg';
import { LatexViewer } from '@/components/basics/Latex/LatexViewer';
import { Table } from '@/components/basics/Table';
import { MetadataPreview } from "@/components/features/Quiz/MetadataPreview";

type QuestionViewerProps = {
  index: number;
  question: QuestionDetailData;
};

export function QuestionViewer({
  index,
  question,
}: QuestionViewerProps) {
  const [metaDataPreview, setMetaDataPreview] = useState<string[]>([]);

  return (
    <div className="relative min-h-screen border px-5 pt-10">
      {metaDataPreview.length > 0 && (
        <MetadataPreview
          urls={metaDataPreview}
          onClose={() => {
            setMetaDataPreview([]);
          }}
        />
      )}
      <div className="mb-5 pr-7">
        <b>{`Question ${index + 1}: `}</b>
        <LatexViewer latex={question.createDto.questionText} />
      </div>

      {question.questionMetadata?.length > 0 && (
        <div className="mb-4 flex w-full flex-wrap gap-2 overflow-y-auto rounded-lg border border-gray-300 p-2">
          {question.questionMetadata?.map(metadata => (
            <div
              className="relative shrink-0"
              key={metadata.dataLink}
            >
              <div className="group relative overflow-hidden rounded-md">
                <Image
                  src={metadata.dataLink}
                  alt="metadata preview"
                  width={0}
                  height={0}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="h-[150px] w-auto max-w-full object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {question.createDto.description !== '' && (
        <div className="my-2 rounded-lg border border-[#c2994d] bg-[#ffe6b8] p-2 px-4 pr-7">
          <b>Answer Explanation</b>
          {`: `}
          <LatexViewer latex={question.createDto.description} />
          {question.solutionMetadata?.length > 0 && (
            <div className="mb-4 grid max-h-[400px] w-full grid-cols-3 gap-2 overflow-y-auto rounded-lg border border-gray-300 p-2 sm:grid-cols-4 md:grid-cols-5">
              {question.solutionMetadata?.map(metadata => (
                <div
                  className="relative aspect-square w-full"
                  key={metadata.dataLink}
                >
                  <div className="group relative size-full cursor-pointer overflow-hidden rounded-md">
                    <Image
                      src={metadata.dataLink}
                      alt="metadata preview"
                      fill
                      style={{ objectFit: 'cover' }}
                      sizes="100vw"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
      <p className="mb-2">
        <b>Score: </b>
        {`${question.score}`}
      </p>

      {question.file && (
        <div className="mb-2 flex items-center gap-2">
          <Image src={Attachment} width={20} height={20} alt="Attachment" />
          <span>Image Attachment</span>
        </div>
      )}
      <p className="my-2">
        {`Type: ${
          question.createDto.type === 'MULTIPLE_CHOICE' ? 'Choice' : 'Fill'
        }`}
      </p>
      {question.questionChoices.length > 0 && (
        <Table
          data={question.questionChoices.map(choice =>
            question.createDto.type === 'MULTIPLE_CHOICE'
              ? {
                  answer: (
                    <div className="flex gap-4">
                      {choice.choice !== '{{{}}}' && (
                        <LatexViewer latex={choice.choice as string} />
                      )}
                      {choice.image && (
                        <div className="relative h-[100px] w-full">
                          <div className="relative h-full w-auto cursor-pointer overflow-hidden rounded-md">
                            <Image
                              src={choice.image}
                              alt="metadata preview"
                              width={100}
                              height={100}
                              className="h-full w-auto"
                              style={{ objectFit: 'cover' }}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  ),
                  correct: (
                    <input
                      type="checkbox"
                      className="rounded"
                      checked={choice.isCorrect}
                      readOnly
                    />
                  ),
                }
              : {
                  answer: choice.choice,
                  correct: (
                    <input
                      type="checkbox"
                      className="rounded"
                      checked={choice.isCorrect}
                      readOnly
                    />
                  ),
                },
          )}
        />
      )}
    </div>
  );
}
