import PlaceFilter from "./PlaceFilter/PlaceFilter";

export default function PlaceSection() {
  return (
    <section className="max-w-[1680px] mx-auto px-20 pt-[120px] pb-[120px]">
      <h2 className="font-exo2 text-[48px] leading-[72px]">
        Duis tincidunt ut ligula vitae mollis
      </h2>
      <PlaceFilter />
    </section>
  );
}
