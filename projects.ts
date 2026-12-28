export type Project = {
  title: string;
  what: string;
  why: string;
  result: string;
  link: string | null;
  noLinkReason: string | null;
};

// YOUR TURN start projects-data
// Chapter 3.4. Move your project write-ups here from content/site.md, field by field.
export const projects: Project[] = [
  {
    title: "Hamari Manzil",
    what: "Designed and worked on the frontend of a website where students can easily search and find hostels based on their preferences and contact owners on WhatsApp, as part of a team project at Amal Academy.",
    why: "Students were losing trips to hostels that looked different from their photos, and parents worried about safety.",
    result: "Our team onboarded 30 hostels and engaged 50 students.",
    link: "https://hamari-manzil.vercel.app",
    noLinkReason: null,
  },
  {
    title: "Explorra",
    what: "Built a travel website in React where visitors can explore popular travel destinations, discover recent trips, and learn about travel services.",
    why: "Travelers need a simple and engaging platform to explore destinations and find travel information without navigating complicated websites.",
    result:
      "Built a responsive, multi-page website using React.js, featuring Home, About, Services, Contact, and Sign Up pages, with reusable components and smooth navigation.",
    link: "https://explorra.vercel.app",
    noLinkReason: null,
  },
];
// YOUR TURN end projects-data
