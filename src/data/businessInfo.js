// All business facts live here. Source: the shop's Google Maps listing supplied by the developer.
export const business = {
  name: "Rebirth Tattoo Company",
  legalName: "Rebirth Tattoo Company LLC",
  category: "Tattoo shop",
  street: "2530 Parkway #3",
  locality: "Pigeon Forge",
  region: "TN",
  postalCode: "37863",
  country: "US",
  locatedIn: "The Shops at the Square",
  phoneDisplay: "+1 865-286-9090",
  phoneHref: "tel:+18652869090",
  phoneE164: "+1-865-286-9090",
  timeZone: "America/New_York",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Rebirth+Tattoo+Company+2530+Parkway+Pigeon+Forge+TN+37863",
  // No website, Facebook, Instagram or WhatsApp supplied: none are shown.
  socials: [],
};

// day: 0 = Sunday ... 6 = Saturday. Times in minutes after midnight.
// NOTE: Thursday and Friday were shown as Christmas holiday hours on the listing.
// They are used here until the owner confirms the regular hours.
export const hours = [
  { day: 0, label: "Sunday", open: 12 * 60, close: 18 * 60 },
  { day: 1, label: "Monday", open: 12 * 60, close: 18 * 60 },
  { day: 2, label: "Tuesday", open: 11 * 60, close: 20 * 60 },
  { day: 3, label: "Wednesday", open: 11 * 60, close: 20 * 60 },
  { day: 4, label: "Thursday", open: 11 * 60, close: 20 * 60 },
  { day: 5, label: "Friday", open: 11 * 60, close: 22 * 60 },
  { day: 6, label: "Saturday", open: 11 * 60, close: 22 * 60 },
];
