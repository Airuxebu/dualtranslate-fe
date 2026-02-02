"use client";
import { Mic, MicOff } from "lucide-react";
import { useState } from "react";

const Microphone = () => {
  const [isMicActive, setIsMicActive] = useState(false);
  return (
    <button
      className={`fixed bottom-10 left-[50%] -translate-x-[50%] p-5 rounded-full cursor-pointer shadow-2xl ${isMicActive ? "bg-white border" : "bg-red-400"}`}
      onClick={() => setIsMicActive((prev) => !prev)}
    >
      {isMicActive ? <Mic size={30} /> : <MicOff size={30} />}
    </button>
  );
};

export default Microphone;
