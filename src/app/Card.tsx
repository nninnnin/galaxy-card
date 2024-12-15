"use client";

import {
  useSpringValue,
  animated,
} from "@react-spring/web";
import { spring } from "motion";
import {
  motion,
  animate,
  useSpring,
} from "motion/react";
import React, {
  PointerEvent,
  useEffect,
  useState,
} from "react";

const Card = () => {
  const test = useSpringValue(0);

  useEffect(() => {
    console.log(test, {
      config: {
        mass: 2,
        friction: 5,
        tension: 80,
      },
    });

    setTimeout(() => {
      test.start(100);
    }, 1000);
  }, [test]);

  const [flip, setFlip] = useState(false);

  const [rotateAs, setRotateAs] = useState({
    x: 0,
    y: 0,
  });

  const handleClick = () => {
    setFlip((prev) => !prev);

    setRotateAs((prev) => ({
      x: prev.x >= 180 ? 0 : 180,
      y: 0,
    }));
  };

  const [duration, setDuration] = useState(1);

  const handlePointerMove = (
    e: PointerEvent<HTMLDivElement>
  ) => {
    const { clientX, clientY } = e;

    if (!e.target) return;

    setTimeout(() => setDuration(0));

    const rect = (
      e.target as HTMLElement
    ).getBoundingClientRect();

    const 카드기준_포인터위치 = {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };

    const { width: cardWidth, height: cardHeight } =
      rect;

    const 움직인비율 = {
      x: (카드기준_포인터위치.x / cardWidth) * 2 - 1,
      y: (카드기준_포인터위치.y / cardHeight) * 2 - 1,
    };

    console.log(움직인비율);

    setRotateAs({
      x: -(flip
        ? 180 + 움직인비율.x * 50
        : 움직인비율.x * 50),
      y: -움직인비율.y * 50,
    });
  };

  const rotX = -Math.max(
    Math.min(rotateAs.y, 50),
    -50
  );
  const rotY = Math.max(
    Math.min(rotateAs.x, 50 + 180),
    -50 - 180
  );

  return (
    <>
      <animated.div
        style={{
          opacity: test,
          width: 100,
          height: 100,
          backgroundColor: "red",
          position: "fixed",
          top: "0",
          left: "0",
        }}
      >
        ABC
      </animated.div>

      <div className="card-container bg-[violet]">
        <motion.div
          className="card-rotator"
          onClick={handleClick}
          animate={{
            rotateY: `${Math.max(
              Math.min(rotateAs.x, 50 + 180),
              -50 - 180
            )}deg`,
            rotateX: `${-Math.max(
              Math.min(rotateAs.y, 50),
              -50
            )}deg`,
          }}
          transition={{
            duration,
          }}
          onPointerMove={handlePointerMove}
          onMouseOut={() => {
            setDuration(0.3);

            console.log(rotateAs);

            // animate(
            //   ".card-rotator",
            //   {
            //     rotateY: [
            //       `${rotY}deg`,
            //       `${rotY + 5}deg`,
            //     ],
            //     rotateX: [
            //       `${rotX}deg`,
            //       `${rotX + 5}deg`,
            //     ],
            //   },
            //   {
            //     type: spring,
            //     bounce: 0.5,
            //     duration: 2,
            //   }
            // );
          }}
        >
          <div className="side front"></div>
          <div className="side back"></div>
        </motion.div>
      </div>
    </>
  );
};

export default Card;
