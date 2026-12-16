import { Footer } from "./components/footer";
import { Hero } from "./components/hero";
import { RidgeCatalog } from "./components/ridge-catalog";

export default function Home() {
  return (
    <main>
      <Hero />
      <RidgeCatalog />
      <Footer />
    </main>
  );
}
