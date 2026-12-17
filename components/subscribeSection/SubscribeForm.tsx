"use client";
import Image from "next/image";
import SendIcon from "@/assets/icon-send.png";
import { useState } from "react";
export default function SubscribeForm() {
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);

  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const isValid = EMAIL_PATTERN.test(email);
  const showError = touched && !isValid;
  const showValid = touched && isValid;

  return (
    <form
      className="mt-[106px] w-full max-w-[500px]"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        setTouched(true);
      }}
    >
      <label
        htmlFor="email"
        className="font-exo2 font-bold text-[16px] text-white"
      >
        Subscribe to our newsletter
      </label>
      <div className="relative mt-[16px] font-exo2 text-[16px] ">
        {/* showValid일때 연두색 테두리 */}
        <input
          type="email"
          id="email"
          name="email"
          placeholder="Enter your email"
          className={` h-[50px] placeholder:text-white pl-4 text-left rounded-[7px] border-1 bg-white/10 backdrop-blur-[5px] text-white  w-full pr-[56px] ${showError ? "border-invalid" : showValid ? "border-valid" : "border-white"}`}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => {
            if (email.trim()) setTouched(true);
          }}
        />
        <button
          type="submit"
          aria-label="Subscribe"
          className="absolute inset-y-0 right-0 w-[56px] flex items-center justify-center"
        >
          <Image
            src={SendIcon}
            alt=""
            width={32}
            height={32}
            className={showError ? "opacity-40" : ""}
          />
        </button>
      </div>
      {showError && (
        <p className="text-invalid text-[14px] mt-2">
          Please enter a valid email!
        </p>
      )}
    </form>
  );
}
