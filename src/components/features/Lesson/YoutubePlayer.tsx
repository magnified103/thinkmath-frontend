'use client';
import React from 'react';
import YouTube from 'react-youtube';

type Props = {
  videoId: string;
};

function YoutubePlayer({
  videoId
}: Props) {
  // const videoId = 'AYrk1K6gXZc';
  const opts = {
    height: '100%',
    width: '100%',
    playerVars: {
      autoplay: 1,
    },
  };
  return (
    <div className="flex justify-center">
      <YouTube videoId={videoId} opts={opts} className="aspect-video w-full" />
    </div>
  );
}

export { YoutubePlayer };
