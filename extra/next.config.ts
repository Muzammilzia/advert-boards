export default {
  devIndicators: false,
  async redirects() {
    return [
      {
        source: "/:direction(city-signal|night-shift|the-avenue|fast-lane|poster-club|tidal)/:variant([a-e])",
        destination: "/themes/:direction/:variant",
        permanent: false,
      },
    ];
  },
};
