import Faq from "@/components/home/Faq";
import StoriesSection from "@/components/home/StoriesSection";
import InstagramSection from "@/components/home/InstagramSection";
import TourSection from "@/components/home/TourSection";
import Destination from "@/components/home/Destination";
import StateSection from "@/components/home/StateSection";
import Hero from "@/components/home/Hero";

export default function page() {
  return (
    <> 
      <Hero/>
      <StateSection/>
      <Destination/>
      <TourSection/>
      <InstagramSection/>
      <StoriesSection/>
      <Faq/>
    </>
  )
}



// export default function Page() {
//   return <h1>Test Page</h1>;
// }

// import Destination from "@/components/home/Destination";
// import StateSection from "@/components/home/StateSection";
// import Hero from "@/components/home/Hero";

// export default function Page() {
//   return (
//     <>
//       <Hero />
//       <StateSection/>
//       <Destination/>
//     </>
//   );
// }