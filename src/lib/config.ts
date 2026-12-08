export const site = {
  name: "Booked Out",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://bookedout.example",
};

export const config = {
  bookingUrl:
    process.env.NEXT_PUBLIC_BOOKING_URL ||
    "https://calendly.com/bookedout-20-minute-call",
  contactEmail:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@bookedout.example",
  linkedinUrl:
    process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://linkedin.com/in/jelvin-kiteete",
};
