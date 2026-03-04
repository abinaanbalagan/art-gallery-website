import { Outlet } from "react-router";
import { Navigation } from "./Navigation";
import { Footer } from "./Footer";
import { CartProvider } from "../contexts/CartContext";
import { ArtworkProvider } from "../contexts/ArtworkContext";
import { Toaster } from "./ui/sonner";

export function Root() {
  return (
    <ArtworkProvider>
      <CartProvider>
        <div className="min-h-screen bg-black text-white flex flex-col">
          <Navigation />
          <main className="flex-1">
            <Outlet />
          </main>
          <Footer />
          <Toaster theme="dark" />
        </div>
      </CartProvider>
    </ArtworkProvider>
  );
}