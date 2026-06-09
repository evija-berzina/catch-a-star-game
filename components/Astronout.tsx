"use client";
import {useState} from "react"
import Image from "next/image";


export function Astronout() {
  const [x, setX] = useState(0);
  const [moveRight, setMoveRight] = useState(false);

  const astronautWidth = 100;
  const playgroundWidth = 500;
  const movableWidth = playgroundWidth-astronautWidth;

  function moveAstronout(e: React.KeyboardEvent<HTMLDivElement>) {
    const keyName = e.key;
    console.log(keyName);

    if(keyName === "ArrowRight" && x < (movableWidth/2)) {
      setX(prev => prev+5);
      setMoveRight(true);
    } else if (keyName === "ArrowLeft" && x > (-movableWidth/2)) {
      setX(prev => prev-5);
      setMoveRight(false);
    }
  }

  return (
    <div
      tabIndex={0}
      onKeyDown={moveAstronout}
      className={`absolute bottom-6 outline-none`}
      style={{transform: `translateX(${x}px) ${moveRight ? "scaleX(-1)" : "scaleX(1)"}`}}
    >
      <Image src={x%2 === 0 ? "/astronaut2.png" : "/astronaut3.png"} alt="Astronaut" width={100} height={100} />
    </div>
  )
}