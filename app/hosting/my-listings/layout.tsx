"use client"

import LogoAndUser from "@/app/(components)/logo-and-user";

export default function MyListingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="w-full h-screen bg-[#FFFAFA]">
      <LogoAndUser />
      {children}
    </div>
  )
}
