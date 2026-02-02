import React from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Label } from "./ui/label";
import Message from "./Message";

const VisitorWindow = ({ data }: { data: any[] }) => {
  return (
    <div className="p-2 text-center flex-1">
      <p className="font-semibold my-2">Visitor</p>
      <div className="p-4 rounded-2xl border">
        <div>
          <Select>
            <Label className="mb-2 opacity-50" htmlFor="lang">
              Your selected language
            </Label>
            <SelectTrigger className="w-full">
              <SelectValue id="lang" placeholder="Select your language" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="nl">Dutch</SelectItem>
                <SelectItem value="fr">French</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        {/* chat window */}
        <div className="mt-8 flex flex-col gap-4 text-left">
          {data &&
            data.map((message) => {
              return (
                <Message
                  key={message.id}
                  isSender={message.origin === "visitor" ? true : false}
                  text={
                    message.origin === "visitor"
                      ? message.original
                      : message.message
                  }
                  orig={message.origin === "teacher" ? message.original : null}
                />
              );
            })}
        </div>
      </div>
    </div>
  );
};

export default VisitorWindow;
