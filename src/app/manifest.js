export default function manifest() {
  return {
    name: "ExamZero — Zero-Fluff Exam Prep",
    short_name: "ExamZero",
    description: "Official alerts, eligibility calculator, daily MCQs & study vault.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#2563eb",
    orientation: "portrait",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
