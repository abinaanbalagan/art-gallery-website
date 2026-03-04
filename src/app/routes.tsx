import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Home } from "./components/Home";
import { Gallery } from "./components/Gallery";
import { ArtworkDetail } from "./components/ArtworkDetail";
import { Cart } from "./components/Cart";
import { ArtistPortal } from "./components/ArtistPortal";
import { Checkout } from "./components/Checkout";
import { NotFound } from "./components/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "gallery", Component: Gallery },
      { path: "artwork/:id", Component: ArtworkDetail },
      { path: "cart", Component: Cart },
      { path: "artist-portal", Component: ArtistPortal },
      { path: "checkout", Component: Checkout },
      { path: "*", Component: NotFound },
    ],
  },
]);
