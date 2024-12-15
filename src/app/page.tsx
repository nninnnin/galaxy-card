import Card from "@/app/Card";
import { HoloCard } from "@/app/HoloCard";
import clsx from "clsx";

export default function Home() {
  return (
    <div
      className={clsx(
        "flex items-center justify-center",
        "w-[100vw] h-[100dvh]"
      )}
    >
      <HoloCard
        url={
          "https://assets.codepen.io/13471/pikachu-gx.webp"
        }
        showSparkles={false}
      />
    </div>
  );
}
