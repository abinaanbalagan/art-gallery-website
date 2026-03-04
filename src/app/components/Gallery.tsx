import { useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { Search, Filter } from "lucide-react";
import { useArtwork } from "../contexts/ArtworkContext";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Gallery() {
  const { artworks } = useArtwork();
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("all");

  const categories = ["all", "Digital Art", "3D Art", "AI Art", "Generative Art", "Photography", "Mixed Media"];

  const filteredArtworks = artworks.filter((artwork) => {
    const matchesSearch =
      artwork.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      artwork.artist.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = category === "all" || artwork.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-12"
        >
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Art Gallery
          </h1>
          <p className="text-gray-400 text-lg">
            Discover extraordinary digital artworks from visionary creators
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="mb-8 flex flex-col sm:flex-row gap-4"
        >
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search artworks or artists..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-black/50 border-cyan-500/20 focus:border-cyan-500/50 text-white"
            />
          </div>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="w-full sm:w-48 bg-black/50 border-cyan-500/20 focus:border-cyan-500/50 text-white">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent className="bg-gray-900 border-cyan-500/20">
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat} className="text-white hover:bg-cyan-500/10">
                  {cat === "all" ? "All Categories" : cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArtworks.map((artwork, index) => (
            <motion.div
              key={artwork.id}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link to={`/artwork/${artwork.id}`} className="group block">
                <div className="relative overflow-hidden rounded-xl bg-black/50 border border-cyan-500/20 hover:border-cyan-500/50 transition-all">
                  <div className="aspect-square overflow-hidden">
                    <ImageWithFallback
                      src={artwork.image}
                      alt={artwork.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  <div className="p-4">
                    <h3 className="text-xl font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors">
                      {artwork.title}
                    </h3>
                    <p className="text-gray-400 text-sm mb-2">by {artwork.artist}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-cyan-400 font-bold text-lg">
                        ${artwork.price.toLocaleString()}
                      </span>
                      <span className="text-xs text-gray-500 bg-purple-500/20 px-2 py-1 rounded">
                        {artwork.category}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {filteredArtworks.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-400 text-lg">No artworks found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}