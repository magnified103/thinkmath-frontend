"use client";
import React, { useEffect, useRef, useState } from "react";
import { useProfileDetailStore } from "@/stores";

type DecorationFrame = {
  name: string;
  path: string;
};

const decorationFrames: DecorationFrame[] = [
  {
    name: "Demo",
    path: "/demo.svg",
  },
];

// avatar đang trong quá trình hoàn thiện chưa hoàn chỉnh. Chỉ là demo.
function Avatar() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { user } = useProfileDetailStore();
  const [decoration] = useState<DecorationFrame>(decorationFrames[0]);

  const drawAvatar = React.useCallback(async () => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }

    const canvasSize = 120;
    const dpr = 1;
    const avatar = new Image();

    avatar.src = user?.profile.avatar || "/images/avatar.svg";
    avatar.onload = () => {
      canvas.width = canvasSize * dpr;
      canvas.height = canvasSize * dpr;
      canvas.style.width = `${canvasSize}px`;
      canvas.style.height = `${canvasSize}px`;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.beginPath();
      const radius = (canvasSize - 10) / 2;
      const centerX = canvasSize / 2;
      const centerY = canvasSize / 2;
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2, false);
      ctx.clip();

      const avatarSize = canvasSize - 10;
      const scale = Math.max(
        avatarSize / avatar.width,
        avatarSize / avatar.height
      );
      const scaledWidth = avatar.width * scale;
      const scaledHeight = avatar.height * scale;
      const offsetX = (canvasSize - scaledWidth) >> 1;
      const offsetY = (canvasSize - scaledHeight) >> 1;
      ctx.drawImage(avatar, offsetX, offsetY, scaledWidth, scaledHeight);
      ctx.restore();

      if (decoration?.path) {
        const decorationImg = new Image();
        decorationImg.src = decoration.path;

        decorationImg.onload = () => {
          const frameWidth = decorationImg.width;
          const frameHeight = decorationImg.height;

          const scale = Math.max(
            canvasSize / frameWidth,
            canvasSize / frameHeight
          );
          const scaleWidth = frameWidth * scale;
          const scaleHeight = frameHeight * scale;

          const offsetX = (canvasSize - scaleWidth) / 2;
          const offsetY = (canvasSize - scaleHeight) / 2 - 10;

          ctx.drawImage(
            decorationImg,
            offsetX,
            offsetY,
            scaleWidth,
            scaleHeight
          );
        };
      }
    };
  }, [decoration.path, user?.profile]);

  useEffect(() => {
    drawAvatar();
  }, [decoration, drawAvatar, user?.profile]);
  return (
    <div className="flex flex-col items-center">
      <canvas ref={canvasRef} />
    </div>
  );
}

export { Avatar };
