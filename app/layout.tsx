import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CartRevive — Auto-recover abandoned carts with smart timing",
  description: "Automatically sends personalized recovery emails at optimal times based on customer behavior patterns, with A/B tested subject lines and discount offers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e37d6d20-e3dc-4a82-a50f-d436442b6716"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
