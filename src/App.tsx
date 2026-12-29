import EmberDashHeader1 from "../components/EmberDashHeader1/EmberDashHeader1";
import EmberDashHero1 from "../components/EmberDashHero1/EmberDashHero1";
import EmberDashAbout1 from "../components/EmberDashAbout1/EmberDashAbout1";
import EmberDashServices1 from "../components/EmberDashServices1/EmberDashServices1";
import EmberDashGallery1 from "../components/EmberDashGallery1/EmberDashGallery1";
import EmberDashReviews1 from "../components/EmberDashReviews1/EmberDashReviews1";
import EmberDashFAQ1 from "../components/EmberDashFAQ1/EmberDashFAQ1";
import EmberDashContact1 from "../components/EmberDashContact1/EmberDashContact1";
import EmberDashFooter1 from "../components/EmberDashFooter1/EmberDashFooter1";
import contentJson from "../content.json";

const sections = contentJson.sections;

export default function App() {
  return (
    <div id="home" data-site-theme-root className="min-h-screen bg-white text-[#1F1412]">
      <EmberDashHeader1 data={sections.Header.EmberDashHeader1} />
      <main>
        <EmberDashHero1 data={sections.Hero.EmberDashHero1} />
        <EmberDashAbout1 data={sections.About.EmberDashAbout1} />
        <EmberDashServices1 data={sections.Services.EmberDashServices1} />
        <EmberDashGallery1 data={sections.Gallery.EmberDashGallery1} />
        <EmberDashReviews1 data={sections.Reviews.EmberDashReviews1} />
        <EmberDashFAQ1 data={sections.FAQ.EmberDashFAQ1} />
        <EmberDashContact1 data={sections.Contact.EmberDashContact1} />
      </main>
      <EmberDashFooter1 data={sections.Footer.EmberDashFooter1} />
    </div>
  );
}
