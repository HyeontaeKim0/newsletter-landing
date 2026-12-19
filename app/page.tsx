import ProfileSection from "@/components/profileSection/ProfileSection";
import SubscribeSection from "@/components/subscribeSection/SubscribeSection";
import PlaceSection from "@/components/placeSection/PlaceSection";

export default function Home() {
  return (
    <main>
      <ProfileSection />
      <SubscribeSection />
      <PlaceSection />
    </main>
  );
}
