import Intro from "@/components/Intro";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Highlights from "@/components/Highlights";
import About from "@/components/About";
import Locations from "@/components/Locations";
import Offers from "@/components/Offers";
import Reviews from "@/components/Reviews";
import Amenities from "@/components/Amenities";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { getImages } from "@/lib/images";
import { navLinks, reviews } from "@/lib/data";

export default function Page() {
  const offerImages = getImages("offers");
  const reviewImages = getImages("reviews");
  const aboutImage = getImages("about")[0];

  // hide menu links for sections that have nothing to show yet
  const links = navLinks.filter((l) => {
    if (l.href === "#offers") return offerImages.length > 0;
    if (l.href === "#reviews") return reviewImages.length > 0 || reviews.length > 0;
    return true;
  });

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Intro />
      <Navbar links={links} />
      <main id="main">
        <Hero />
        <Highlights />
        <About image={aboutImage} />
        <Locations />
        <Offers images={offerImages} />
        <Reviews images={reviewImages} />
        <Amenities />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <JsonLd />
    </>
  );
}
