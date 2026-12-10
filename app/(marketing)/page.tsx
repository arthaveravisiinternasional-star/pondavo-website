import { Footer, Navbar } from "@/components/layout";
import {
  Faq,
  Features,
  FinalCta,
  Hero,
  Pricing,
  Security,
  Waitlist,
} from "@/components/sections/landing";

export default function LandingPage() {
  return (
    <>
      {/* The white page "lifts off" the dark footer sitting behind it. */}
      <div className="bg-ink">
        <div className="rounded-b-[40px] bg-surface lg:rounded-b-[48px]">
          <Navbar />
          <main>
            <Hero />
            <Waitlist />
            <Features />
            <Security />
            <Pricing />
            <Faq />
            <FinalCta />
          </main>
        </div>
        <Footer />
      </div>
    </>
  );
}
