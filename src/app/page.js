import Button from "@/component/button";
import FooterButton from "@/component/FooterButton";
import FooterHeading from "@/component/FooterHeading";
import FooterSection from "@/component/FooterSection";
import Header from "@/component/Header";
import HeroSection from "@/component/HeroSection";
import Navbar from "@/component/Navbar";
import ProductSection from "@/component/ProductSection";
import Image from "next/image";


export default function Home() {
  return (
    <div className="bg-white">
      <Navbar />

      <Header />
      <Button />
      <HeroSection />
      <ProductSection />
      <FooterHeading/>
      <FooterButton/>
      <FooterSection/>
    </div>

  );
}
