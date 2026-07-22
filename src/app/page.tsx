import { Hero } from "@/components/home/Hero";
import { Skills } from "@/components/home/Skills";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { ContactCTA } from "@/components/home/ContactCTA";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rishav Kumar | Technical Founder & Lead Full-Stack Engineer",
  description: "Technical Founder & Lead Full-Stack Engineer building scalable SaaS and AI products with Next.js, Laravel, and cloud architecture.",
};

export default function Home() {
  return (
    <div className="flex flex-col gap-20 pb-20">
      <Hero />
      <Skills />
      <FeaturedProjects />
      <ContactCTA />
    </div>
  );
}
