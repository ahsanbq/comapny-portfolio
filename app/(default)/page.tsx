export const metadata = {
  title: "Nautilus Software Labs - Innovating Digital Solutions for the Future",
  description: "Professional software development company in Bangladesh delivering custom software, web development, backend solutions, and more to global clients.",
};

import PageIllustration from "@/components/page-illustration";
import Hero from "@/components/hero-home";
import Workflows from "@/components/workflows";
import Features from "@/components/features";
import Team from "@/components/team";
import Testimonials from "@/components/testimonials";
import Cta from "@/components/cta";

export default function Home() {
  return (
    <>
      <PageIllustration />
      <Hero />
      <Workflows />
      <Features />
      <Team />
      <Testimonials />
      <Cta />
    </>
  );
}
