import ShuffledProfiles from "./ShuffledProfiles";
export default function ProfileSection() {
  return (
    <section className="max-w-[1680px] mx-auto px-20 pt-[120px]">
      <p className="font-exo2 text-[48px] leading-[72px]">
        Snap photos and share like never before
      </p>
      <ShuffledProfiles />
    </section>
  );
}
