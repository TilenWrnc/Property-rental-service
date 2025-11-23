import Footer from "../(components)/footer";
import Navbar from "../(components)/navbar";

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="details-page-container">
      <Navbar />
      {children}
      <Footer />
    </div>
  )
}
