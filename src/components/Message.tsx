import React, { FC } from "react";

interface MessageProps {
  isSender: boolean;
  text: string;
  orig?: string;
}

const Message: FC<MessageProps> = ({ isSender, text, orig }) => {
  return (
    <div
      className={`w-full p-4 rounded-2xl ${isSender ? "bg-blue-100" : "border"}`}
    >
      <h6 className="font-semibold">{text}</h6>
      {orig ? <p className="text-xs opacity-50 italic">Orig: {orig}</p> : ""}
    </div>
  );
};

export default Message;
