import ReactGA from "react-ga4";

const MEASUREMENT_ID = "G-52BYFW1NBD";

export function initializeAnalytics() {
  ReactGA.initialize(MEASUREMENT_ID);
  ReactGA.send({
    hitType: "pageview",
    page: window.location.pathname + window.location.search,
  });
}