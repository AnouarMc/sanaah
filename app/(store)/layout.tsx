import Navbar from "@/components/navbar";
import { Toaster } from "react-hot-toast";

export default async function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="min-h-screen px-6 md:px-14 pb-12">
        <Navbar />
        {children}
      </div>

      <Toaster />
    </>
  );
}
