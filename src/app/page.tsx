import { Experience } from "@/features/experience/Experience";
import { Navigation } from "@/features/experience/Navigation";
import { RangeSection } from "@/features/lineup/RangeSection";
import { BookingSection } from "@/features/booking/BookingSection";
import { DealershipSection } from "@/features/dealership/DealershipSection";
import { SiteFooter } from "@/features/footer/SiteFooter";
import {
  autoDealerJsonLd,
  breadcrumbJsonLd,
  vehicleListJsonLd,
} from "@/lib/seo";

/**
 * One page, one journey: the cinematic track flows into the range,
 * the range into the booking, the booking into the dealership.
 */
export default function HomePage() {
  return (
    <>
      <Navigation />
      <main id="top">
        <Experience />
        <RangeSection />
        <BookingSection />
        <DealershipSection />
      </main>
      <SiteFooter />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(autoDealerJsonLd()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(vehicleListJsonLd()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd()) }}
      />
    </>
  );
}
