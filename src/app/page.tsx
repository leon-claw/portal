import Hero from "@/components/Hero";
import AppGrid from "@/components/AppGrid";
import { apps, categories } from "@/config/portal";

export default function Home() {
  return (
    <>
      <Hero />
      <AppGrid apps={apps} categories={categories} />
    </>
  );
}
