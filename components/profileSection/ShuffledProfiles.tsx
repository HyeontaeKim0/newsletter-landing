"use client";
import { useState, useEffect } from "react";
import ProfileCard from "./ProfileCard";
import { profiles } from "@/data/profiles";

export default function ShuffledProfiles() {
  const [shuffledProfiles, setShuffledProfiles] = useState(profiles);

  useEffect(() => {
    const copy = [...profiles];

    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setShuffledProfiles(copy);
  }, []);

  return (
    <div className="grid grid-cols-3 gap-5 mt-[134px]">
      {shuffledProfiles.map((profile) => (
        <ProfileCard
          key={profile.id}
          title={profile.title}
          description={profile.description}
          imageSrc={profile.imageSrc}
          learnMore={profile.learnMore}
        />
      ))}
    </div>
  );
}
