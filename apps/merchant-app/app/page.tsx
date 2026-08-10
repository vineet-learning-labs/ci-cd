"use client";

import { useBalance } from "@repo/store/balance";

export default function () {
  const balance = useBalance();
  return <div>
    hi there {balance} from branch2
    Made some more changes in branch2
    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quam, provident?
    Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos, quasi.
    Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis, harum.
    Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nisi, sequi?
  </div>
}