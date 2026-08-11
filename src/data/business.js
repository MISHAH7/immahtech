// Single source of truth for contact details referenced across the site.
export const BUSINESS = {
  name: "ImmahTech Digital Solutions",
  tagline: "Your Trusted Digital Partner",
  phoneDisplay: "0711 201 997",
  whatsappNumber: "254711201997", // international format, no leading zero/plus, for wa.me links
};

export function whatsappLink(message = "Hi ImmahTech, I'd like to ask about a service.") {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
