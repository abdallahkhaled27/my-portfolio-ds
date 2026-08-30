import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abdallah Khaled Abdelwahab | Data Scientist",
  description:
    "Data Science portfolio of Abdallah Khaled Abdelwahab featuring data analysis, machine learning, visualization, and AI projects.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
