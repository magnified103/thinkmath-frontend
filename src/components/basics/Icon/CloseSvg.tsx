import React from 'react';

type CloseSvgProps = {
  fill?: string;
};
function CloseSvg({ fill = 'white' }: CloseSvgProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 9.83367L19.5837 2.25L21.75 4.41633L14.1663 12L21.75 19.5837L19.5837 21.75L12 14.1663L4.41633 21.75L2.25 19.5837L9.83367 12L2.25 4.41633L4.41633 2.25L12 9.83367Z"
        fill={fill}
      />
    </svg>
  );
}

export { CloseSvg };
