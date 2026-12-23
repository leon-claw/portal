import type { Metadata } from "next";
import { GeistSans } from "geist/font";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

import Background from "@/components/Background";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CommandPalette from "@/components/CommandPalette";
import { site, apps, categories } from "@/config/portal";

export const metadata: Metadata = {
  title: {
    default: `${site.name} · ${site.codeName}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
};

/** 在首帧绘制前应用已保存的主题，防止闪烁 */
const themeInitScript = `
(function () {
  try {
    if (localStorage.getItem("nexus:theme") === "light") {
      document.documentElement.classList.add("light");
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-CN" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="min-h-full flex flex-col antialiased">
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <Background />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <CommandPalette apps={apps} categories={categories} />
      </body>
    </html>
  );
}
