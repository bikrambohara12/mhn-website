import Cta from "@/components/home/Cta";
import Aboutus from "@/components/home/Aboutus";
import Testimonials from "@/components/home/Testimonial";
import Fleet from "@/components/home/Fleet";
import Rescue from "@/components/home/RescueSection";

export default function Home() {
  return (
    <>
      <Rescue />
      <Fleet />
      <Testimonials />
      <Aboutus />
      <Cta />
    </>
  );
}