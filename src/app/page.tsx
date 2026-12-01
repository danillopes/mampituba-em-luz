import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Presentation } from "@/components/sections/Presentation";
import { Project } from "@/components/sections/Project";

export default function Home() {
  return <Presentation hero={<Hero />} project={<Project />} footer={<Footer />} />;
}
