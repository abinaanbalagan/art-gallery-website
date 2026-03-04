import { useParams, useNavigate } from "react-router";
import { motion } from "motion/react";
import { ShoppingCart, ArrowLeft, Calendar, Maximize } from "lucide-react";
import { useArtwork } from "../contexts/ArtworkContext";
import { useCart } from "../contexts/CartContext";
import { Button } from "./ui/button";
import { toast } from "sonner";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function ArtworkDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getArtworkById } = useArtwork();
  const { addToCart } = useCart();

  const artwork = getArtworkById(id || "");

  if (!artwork) {
    return (
      <div className="min-h-screen pt-24 px-4 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Artwork not found</h2>
          <Button onClick={() => navigate("/gallery")}>Return to Gallery</Button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(artwork);
    toast.success("Added to cart!", {
      description: `${artwork.title} has been added to your cart.`,
    });
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <Button
            variant="ghost"
            onClick={() => navigate("/gallery")}
            className="mb-8 text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Gallery
          </Button>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-black/50 border border-cyan-500/20">
              <ImageWithFallback
                src={artwork.image}
                alt={artwork.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col"
          >
            <div className="mb-6">
              <span className="inline-block bg-purple-500/20 text-purple-400 px-3 py-1 rounded-full text-sm mb-4">
                {artwork.category}
              </span>
              <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                {artwork.title}
              </h1>
              <p className="text-xl text-gray-400 mb-2">by {artwork.artist}</p>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {artwork.year}
                </span>
                <span className="flex items-center gap-1">
                  <Maximize className="w-4 h-4" />
                  {artwork.dimensions}
                </span>
              </div>
            </div>

            <div className="border-t border-b border-cyan-500/20 py-6 mb-6">
              <div className="text-3xl font-bold text-cyan-400 mb-2">
                ${artwork.price.toLocaleString()}
              </div>
              <p className="text-gray-400 text-sm">Original digital artwork</p>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-bold text-white mb-3">About this artwork</h3>
              <p className="text-gray-400 leading-relaxed">{artwork.description}</p>
            </div>

            <div className="mt-auto space-y-4">
              <Button
                size="lg"
                onClick={handleAddToCart}
                className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white border-0"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                Add to Cart
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10"
                onClick={() => {
                  addToCart(artwork);
                  navigate("/checkout");
                }}
              >
                Buy Now
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}