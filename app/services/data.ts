type Field = [string, "text" | "number" | string[], string?];
type Service = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  includes: string[];
  fields: Field[];
};

export const services: Service[] = [
  {
    slug: "promotional-stalls", name: "Promotional stalls",
    tagline: "Meet your audience in person.",
    summary: "Set up a branded stall at a university, school, mall or event. Our team introduces your brand, runs demos and hands out samples.",
    includes: ["Venue coordination and permissions", "Stall design, setup and removal", "Trained promoters and a photo report"],
    fields: [
      ["Venue type", ["University", "School", "Mall", "Exhibition", "Other"]],
      ["Preferred venue (optional)", "text", "Campus or event name"],
      ["Stall size", ["6 × 6 ft", "10 × 10 ft", "Custom"]],
      ["Promoters", "number", "2"],
      ["Branding requirements", "text", "Backdrop, counter, signage"],
      ["Product sampling", ["No samples", "Samples supplied by brand", "Help me source samples"]],
    ],
  },
  {
    slug: "branded-water", name: "Branded water distribution",
    tagline: "Put your brand in their hands.",
    summary: "Give away free water bottles with your own label at busy locations. We coordinate packaging, delivery and distribution.",
    includes: ["Custom label layout and printing", "Bottling and delivery to your locations", "Distribution team and a handout report"],
    fields: [
      ["Distribution locations", "text", "Parks, campuses or events"],
      ["Number of bottles", "number", "1000"],
      ["Bottle size", ["250 ml", "500 ml", "1 litre"]],
      ["Label artwork", ["Ready to share", "Need design support"]],
      ["Distribution staff", ["Provided by Advert Boards", "Provided by my team"]],
    ],
  },
  {
    slug: "leaflet-distribution", name: "Leaflet distribution",
    tagline: "Get your offer into the right hands.",
    summary: "Share a launch, discount or event with people in selected neighbourhoods. Choose street handouts, doorstep delivery or both.",
    includes: ["Area and route planning", "Printing coordination and distribution staff", "Delivery counts by area and a photo report"],
    fields: [
      ["Target areas", "text", "Clifton, DHA Phase 6"],
      ["Number of leaflets", "number", "5000"],
      ["Distribution method", ["Hand to hand", "Door to door", "Both"]],
      ["Leaflet size", ["A6", "A5", "A4", "Custom"]],
      ["Printing", ["Already printed", "Print my artwork", "Design and print"]],
    ],
  },
  {
    slug: "product-sampling", name: "Product sampling",
    tagline: "Give people a first taste.",
    summary: "Invite shoppers, commuters or event visitors to try your product. Our promoters explain how it works and collect feedback.",
    includes: ["Venue planning and sample logistics", "Product demonstrations and handouts", "Sample counts and feedback summary"],
    fields: [
      ["Product", "text", "Cold brew coffee"],
      ["Number of samples", "number", "1500"],
      ["Sampling locations", "text", "Supermarkets, campuses"],
      ["Sample format", ["Packaged giveaway", "Served tasting", "Live demonstration"]],
      ["Storage needs", ["Room temperature", "Chilled", "Frozen", "Other"]],
      ["Feedback method", ["Verbal feedback", "QR survey", "No survey"]],
    ],
  },
  {
    slug: "roadshows", name: "Roadshows",
    tagline: "Take your launch on the road.",
    summary: "Bring a branded vehicle and live demonstrations to several stops. Plan a local route or a tour across multiple cities.",
    includes: ["Route planning and venue coordination", "Vehicle branding, crew and setup", "Attendance estimates and photos from each stop"],
    fields: [
      ["Route and stops", "text", "Karachi to Hyderabad via Thatta"],
      ["Number of stops", "number", "4"],
      ["Vehicle", ["Branded van", "Display truck", "Mobile stage", "Recommend a vehicle"]],
      ["Hours per stop", "number", "3"],
      ["Activities", "text", "Live demos, contests, giveaways"],
    ],
  },
  {
    slug: "branded-merchandise-distribution", name: "Branded merchandise distribution",
    tagline: "Give away something worth keeping.",
    summary: "Share custom totes, caps, T-shirts or gift kits at events and busy venues. We can source the items or distribute your existing stock.",
    includes: ["Sourcing and branding coordination", "Packing, delivery and staffed handouts", "Distribution counts and remaining stock report"],
    fields: [
      ["Merchandise", "text", "Canvas totes and caps"],
      ["Total items", "number", "500"],
      ["Supply", ["Source and brand items", "Brand my stock", "Distribute finished items"]],
      ["Packaging", ["Individual items", "Gift kits", "Custom packaging"]],
      ["Distribution locations", "text", "Conference halls, malls"],
      ["Artwork (optional)", "text", "Logo and print colours"],
    ],
  },
];
