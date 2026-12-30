import localFont from "next/font/local";

export const inter = localFont({
  src: [
    { path: "./assets/fonts/inter-400.woff2", weight: "400" },
    { path: "./assets/fonts/inter-500.woff2", weight: "500" },
  ],
});

export const geraldine = localFont({ src: "./assets/fonts/geraldine.woff2" });
