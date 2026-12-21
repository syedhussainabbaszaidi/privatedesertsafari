import "../globals.css";
import TourChatbot from "@/components/TourChatbot";
import ExperienceMotion from "@/components/ExperienceMotion";
import { withBasePath } from "@/lib/site-config";

const LEGACY_STYLESHEETS = [
  "/assets/css/bootstrap.min.css",
  "/assets/css/fontawesome.min.css",
  "/assets/css/swiper-bundle.min.css",
  "/css/style.css?v=20261216-outfitrestore1",
  "/css/animations.css",
  "/css/reference-polish.css?v=20261216-topbarremove1",
  "/css/premium-brand.css?v=20261217-premium2",
  "/css/home-redesign.css?v=20261217-v1",
  "/css/premium-refresh.css?v=20261217-v1",
  "/css/pds-total-redesign.css?v=20261217-v2",
  "/css/gilroy-font.css?v=20261217-v1",
  "/css/inner-pages-premium.css?v=20261217-v1",
  "/css/three-motion.css?v=20261217-v1",
  "/css/oceanfye-reference.css?v=20261217-v1",
  "/css/mobile-drawer-fix.css?v=20261217-v11",
];

/**
 * Legacy layout isolates the 15 legacy stylesheets and scripts strictly to
 * unmigrated routes under app/(legacy)/[...slug]/ so redesigned routes never
 * pay for Bootstrap, FontAwesome, Swiper, or legacy CSS overrides.
 */
export default function LegacyLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      {LEGACY_STYLESHEETS.map((href) => (
        <link
          key={href}
          rel="stylesheet"
          href={withBasePath(href)}
          precedence="legacy"
        />
      ))}
      {children}
      <TourChatbot />
      <ExperienceMotion />
    </>
  );
}
