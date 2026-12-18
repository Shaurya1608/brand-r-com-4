import Season4LandingPage from "@/components/Season4LandingPage";
import LiveEventHome from "@/components/LiveEventHome";

// Post-event mode: show Season 4 Post-Event Recap as the main landing page.
// When Season 5 opens (end of 2027), set SHOW_POST_EVENT_LANDING = false
// to restore the live registration homepage (backend, admin, and pre-event components remain intact).
const SHOW_POST_EVENT_LANDING = true;

export default function Home() {
  return SHOW_POST_EVENT_LANDING ? <Season4LandingPage /> : <LiveEventHome />;
}
