import type { RefObject } from 'react';

type Props = {
  txt: string;
  containerRef: RefObject<HTMLDivElement | null>;
  textRef: RefObject<HTMLParagraphElement | null>;
  randomColor: string;
};

export const OverLapText = ({
  txt,
  containerRef,
  textRef,
  randomColor,
}: Props) => {
  return (
    <div
      ref={containerRef}
      className="flex h-full w-full items-center justify-center overflow-hidden text-white mix-blend-multiply"
      style={{ backgroundColor: randomColor }}
    >
      <p ref={textRef} className="origin-center whitespace-nowrap text-[10em]">
        {txt}
      </p>
    </div>
  );
};
