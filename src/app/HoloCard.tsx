"use client";

import React, {
  useEffect,
  useRef,
  useState,
} from "react";
import { StyledHoloCard } from "./HoloCard.styles";
import Tilt from "react-parallax-tilt";

interface Props {
  children?: React.ReactNode;
  url: string;
  height?: number;
  width?: number;
  showSparkles?: boolean;
}

export const HoloCard = ({
  children,
  url,
  height,
  width,
  showSparkles,
}: Props) => {
  const [hover, setHover] = useState(false);
  const [animated, setAnimated] = useState(true);
  const [
    activeBackgroundPosition,
    setActiveBackgroundPosition,
  ] = useState({
    tp: 0,
    lp: 0,
  });
  const [activeRotation, setActiveRotation] = useState(
    {
      y: 0,
      x: 0,
    }
  );
  const ref = useRef<HTMLInputElement>(null);

  const handleOnMouseOver = (event: any) => {
    setAnimated(false);
    setHover(true);

    const card = ref.current;

    const l =
      event.type === "touchmove"
        ? event.touches[0].clientX
        : event.nativeEvent.offsetX;

    const t =
      event.type === "touchmove"
        ? event.touches[0].clientY
        : event.nativeEvent.offsetY;

    const h = card ? card.clientHeight : 0;
    const w = card ? card.clientWidth : 0;

    var px = Math.abs(Math.floor((100 / w) * l) - 100);
    var py = Math.abs(Math.floor((100 / h) * t) - 100);

    var lp = 50 + (px - 50) / 1.5;
    var tp = 50 + (py - 50) / 1.5;

    setActiveBackgroundPosition({ lp, tp });
  };

  const handleOnMouseOut = () => {
    setHover(false);
    setAnimated(true);
    setActiveRotation({ x: 0, y: 0 });
  };

  return (
    <Tilt>
      <StyledHoloCard
        url={url}
        ref={ref}
        active={hover}
        animated={animated}
        activeRotation={activeRotation}
        activeBackgroundPosition={
          activeBackgroundPosition
        }
        onMouseMove={handleOnMouseOver}
        onTouchMove={handleOnMouseOver}
        onMouseOut={handleOnMouseOut}
        height={height ?? 446}
        width={width ?? 320}
        showSparkles={showSparkles ?? true}
        className="holocard"
      >
        <img
          src="/logo.svg"
          className="w-[80%] h-auto bg-opacity-30 object-contain absolute top-1/2 left-1/2  -translate-x-1/2 -translate-y-1/2 pattern-test mix-blend-color-burn"
        />
        <div className="font-black p-3 mix-blend-color-dodge text-[rgb(157,158,199)]">
          레벨나인은 내일의 문화 경험을 고민하는
          기획자, 프로그래머, 그래픽디자이너,
          공간디자이너, 모션디자이너, 뮤지엄 연구자,
          아카이브 연구자 등 다양한 분야의 전문가로
          구성된 창작 그룹입니다.
        </div>
        {children}
        <div className="absolute top-0 left-0 w-full h-full flex flex-col justify-end text-right font-black p-3 mix-blend-color-dodge text-[rgb(157,158,199)] break-keep">
          현재에 머무르지 않는, 기성의 형태를 거부하는
          저항자(rebel) 정신을 바탕으로 융합과 공동의
          창작 활동을 전개합니다.
          <br />
          특히 문화예술 아카이브를 바탕으로
          데이터기술과 물리적 공간을 융합해 새로운 문화
          경험을 만들어내는 것을 목표로 합니다.
        </div>
      </StyledHoloCard>
    </Tilt>
  );
};
