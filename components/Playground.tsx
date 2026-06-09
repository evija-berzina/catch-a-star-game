import Image from "next/image";
import Moonland from "../public/moonland.png";
import {Star} from "./Star";
import {Astronout} from "./Astronout";

export function Playground() {
  return (
    <>
      <div className="relative flex justify-center items-center">
        <Image src={Moonland} alt="View from Moon to the space and Earth" width={500} height={300} />
        <Star />
        <Astronout />
      </div>
    </>
  )
}