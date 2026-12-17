"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import SubscribeForm from "./SubscribeForm";
const STORAGE_KEY = "background-image";

type BackgroundImage = {
  url: string;
  alt: string;
};

let pendingImage: Promise<BackgroundImage | null> | null = null;

function readSavedImage(): BackgroundImage | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return null;
    const parsed = JSON.parse(saved) as BackgroundImage;
    if (!parsed.url) return null;
    return parsed;
  } catch {
    return null;
  }
}

export default function Background() {
  const [image, setImage] = useState<BackgroundImage | null>(null);

  useEffect(() => {
    const saved = readSavedImage();
    if (saved) {
      setImage(saved);
      return;
    }

    let ignore = false;

    if (!pendingImage) {
      pendingImage = fetch("/api/background")
        .then((response) => {
          if (!response.ok) throw new Error("배경 요청 실패");
          return response.json() as Promise<BackgroundImage>;
        })
        .then((data) => {
          if (!data.url) return null;
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
          } catch {}
          return data;
        })
        .catch(() => {
          pendingImage = null;
          return null;
        });
    }

    pendingImage.then((data) => {
      if (ignore || !data) return;
      setImage(data);
    });

    return () => {
      ignore = true;
    };
  }, []);

  return (
    <section className="relative h-[740px] w-full bg-neutral-800 ">
      {image ? (
        <>
          <Image
            src={image.url}
            alt={image.alt}
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </>
      ) : null}

      <div className="relative max-w-[1680px] mx-auto px-20 pt-[152px] flex flex-col items-center text-center">
        <h2 className="text-[24px] leading-9 font-bold text-white">
          Sed ut perspiciatis unde omnis
        </h2>
        <p className="mt-[23px] text-[18px] leading-[30px] text-white/80">
          There are many variations of passages of Lorem Ipsum available, but
          the majority have suffered alteration in some form, by injected
          humour, or randomised words which don't look even slightly believable.
          If you are going to use a passage of Lorem Ipsum, you need to be sure
          there isn't anything embarrassing hidden in the middle of text. All
          the Lorem Ipsum generators on the Internet tend to repeat predefined
          chunks as necessary.
        </p>
        <div className="w-full h-[1px] bg-white/50 mt-[32px]"></div>
        <p className="mt-[32px] text-[14px] leading-[22px] text-white/60">
          Sed ut perspiciatis unde omnis iste natus error sit voluptatem
          accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae
          ab illo inventore.
        </p>

        <SubscribeForm />
      </div>
    </section>
  );
}
