"use client"

import Footer from "@/app/(components)/footer";
import LogoAndUser from "@/app/(components)/logo-and-user";
import { Toaster } from "@/components/ui/sonner";

export default function DetailsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="details-page-container">
      <LogoAndUser />
      {children}
      <Footer/>
      <Toaster />
    </div>
  )
}
