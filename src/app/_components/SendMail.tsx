"use client";
import React, { useActionState, useState } from "react";
import Section from "./Section";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { sendMail } from "../actions";
import { CheckCircle2 } from "lucide-react";

export interface State {
  success: boolean;
  message?: string;
  isSent: boolean;
}

const SendMail = () => {
  const [state, formAction, isPending] = useActionState(sendMail, {
    message: "",
    success: false,
    isSent: false,
  });
  console.log("State:", state);
  return (
    <Section className="" subHeading="Send Me an Email">
      <div className=" md:min-w-3xl  lg:min-w-3xl  flex  flex-col items-center justify-center px-1 md:px-10  lg:px-16">
        {state.isSent && (
          <div
            className={`w-full flex items-center text-white  mx-2 gap-x-2 p-2 mb-4 rounded-lg ${
              state.success ? "bg-blue-500" : "bg-red-500"
            }`}
          >
            <CheckCircle2 size={18} />{" "}
            <span className="text-sm">{state.message}</span>
          </div>
        )}
        <form action={formAction} className="w-full ">
          <label className="text-xs block mb-2 font-medium" htmlFor="name">
            Your name
          </label>
          <Input
            name="name"
            type="text"
            placeholder="Enter your name, if you have one?"
            className="p-3 dark:border-none w-full"
          />
          <label
            className="block mb-2 mt-4 font-medium text-xs"
            htmlFor="message"
          >
            Your Message
          </label>
          <Textarea
            name="message"
            maxLength={200}
            placeholder="Type your message here?"
            className="mt-2 p-3 ouline-none resize-none h-32 dark:border-none ring-0"
          />
          <Button
            type="submit"
            variant={"default"}
            className="mt-4 px-4 cursor-pointer py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
          >
            {isPending ? "Sending..." : "Send"}
          </Button>
        </form>
      </div>
    </Section>
  );
};

export default SendMail;
