"use client";
import Image from "next/image";
import { useState, useEffect } from "react";

export function Star() {
  const [y, setY] = useState(0);
  const [x, setX] = useState(0);

  const starWidth = 30;
  const playgroundWidth = 500;
  const movableWidth = playgroundWidth-starWidth;


  function fallingStar() {
    const speed = 30;
    setY(prev => {
      if(prev >= 420) {
        return prev = 0;
      } else {
        return prev + speed
      }});
  }

  useEffect(() => {
    const intevalId = setInterval(fallingStar, 500);
    // clearInterval(intevalId);
  }, [])

  useEffect(() => {
    const direction = Math.random() < 0.5 ? -1 : 1;
    const distance = Math.random() * (movableWidth/2);
    if (y === 0) {
      setX(direction * distance);
    }
  }, [y])

  return (
    <>
      <div
        className="absolute -top-10"
        style={{transform: `translateY(${y}px) translateX(${x}px)`}}
      >
        <Image src="/star.png" alt="Star" width={30} height={30} />
      </div>
    </>
  )
}