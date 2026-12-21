//  "use client"; 
import  image from "next/image";
import Hero from "@/component/Hero";
import InfoBoxes from "@/component/InfoBoxes";
import HomeProperties from "@/component/HomeProperties";
import connectDB from "@/config/database";
import FeaturedProperties from "@/component/FeaturedProperties";

export const dynamic = "force-dynamic";
connectDB();

export default function HomePage() {
  return (
    <div>
      <Hero/>  
      <InfoBoxes/>
      <FeaturedProperties/>
      <HomeProperties/>
    
    </div>
  )
}

