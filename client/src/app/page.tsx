import Hero from "@/components/Hero";
import CompanyHistory from "@/components/CompanyHistory";
import NewArrivals from "@/components/NewArrivals";
import AllProducts from "@/components/AllProducts";
import StyleComfort from "@/components/StyleComfort";
import CuratedCombos from "@/components/CuratedCombos";

export default function Home() {
  return (
    <>
      <Hero />
      <CompanyHistory />
      <NewArrivals />
      <AllProducts />
      <StyleComfort />
      <CuratedCombos />
    </>
  );
}
