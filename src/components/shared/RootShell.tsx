"use client";
import { usePathname } from "next/navigation";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { ScrollProgress } from "@/components/motion/ScrollProgress";

export const RootShell = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/joncoadm");

  return (
    <>
      {!isAdmin && <SmoothScroll />}
      {!isAdmin && <ScrollProgress />}
      {!isAdmin && <Navbar />}
      <main
        className="flex-grow"
        style={{ paddingTop: isAdmin ? "0" : "var(--jonco-navbar-h)" }}
      >
        {children}
      </main>
      {!isAdmin && <Footer />}
    </>
  );
};
