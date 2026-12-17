import Image from "next/image";
import { StaticImageData } from "next/image";
interface ProfileCardProps {
  title: string;
  description: string;
  imageSrc: StaticImageData;
  learnMore: string;
}

export default function ProfileCard({
  title,
  description,
  imageSrc,
  learnMore,
}: ProfileCardProps) {
  return (
    <div className="flex flex-col gap-[40px] w-full">
      <Image
        src={imageSrc}
        alt={title}
        width={108}
        height={108}
        className="w-27 h-27 rounded-full object-cover"
      />
      <div className="flex flex-col gap-[24px]">
        <h3 className="text-[24px] leading-9 font-bold">{title}</h3>

        <p className="text-black/80 text-[18px] leading-[30px]">
          {description}
        </p>

        <a
          href="#"
          className="font-exo2 font-bold text-[18px] leading-[30px] uppercase text-link hover:text-link-hover"
        >
          {learnMore}
        </a>
      </div>
    </div>
  );
}
