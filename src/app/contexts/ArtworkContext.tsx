import React, { createContext, useContext, useState, ReactNode } from "react";
import { Artwork } from "./CartContext";

interface ArtworkContextType {
  artworks: Artwork[];
  addArtwork: (artwork: Omit<Artwork, "id">) => void;
  getArtworkById: (id: string) => Artwork | undefined;
}

const ArtworkContext = createContext<ArtworkContextType | undefined>(undefined);

// Initial mock artworks
const initialArtworks: Artwork[] = [
  {
    id: "1",
    title: "Neon Dreams",
    artist: "Sarah Chen",
    price: 2500,
    image: "https://images.unsplash.com/photo-1771875797343-81b2beb5e7c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwZGlnaXRhbCUyMGFic3RyYWN0JTIwYXJ0JTIwbmVvbnxlbnwxfHx8fDE3NzI2NDQwMjd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "A vibrant exploration of color and light in the digital age.",
    category: "Digital Art",
    dimensions: "3840 x 2160 px",
    year: 2025,
  },
  {
    id: "2",
    title: "Quantum Flux",
    artist: "Marcus Rivera",
    price: 3200,
    image: "https://images.unsplash.com/photo-1716889033775-b93550f8247b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMGFic3RyYWN0JTIwcGFpbnRpbmclMjBtb2Rlcm58ZW58MXx8fHwxNzcyNjQ0MDI4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Abstract representation of quantum mechanics through generative art.",
    category: "Generative Art",
    dimensions: "4096 x 4096 px",
    year: 2026,
  },
  {
    id: "3",
    title: "Cybernetic Soul",
    artist: "Yuki Tanaka",
    price: 4500,
    image: "https://images.unsplash.com/photo-1639342477306-7b8a5c4965b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnB1bmslMjBuZW9uJTIwbGlnaHRzJTIwYXJ0fGVufDF8fHx8MTc3MjY0NDAyOHww&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Merging humanity with technology in a visual symphony.",
    category: "3D Art",
    dimensions: "5000 x 3000 px",
    year: 2026,
  },
  {
    id: "4",
    title: "Neural Networks",
    artist: "Alex Kim",
    price: 2800,
    image: "https://images.unsplash.com/photo-1658988958556-72342117610f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob2xvZ3JhcGhpYyUyMGRpZ2l0YWwlMjBhYnN0cmFjdHxlbnwxfHx8fDE3NzI2NDQwMjl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "AI-assisted artwork exploring the beauty of machine learning.",
    category: "AI Art",
    dimensions: "2560 x 1440 px",
    year: 2025,
  },
  {
    id: "5",
    title: "Holographic Memory",
    artist: "Elena Volkov",
    price: 3600,
    image: "https://images.unsplash.com/photo-1759266585472-2e4f017be2d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnZW5lcmF0aXZlJTIwYXJ0JTIwcGF0dGVybnMlMjBjb2xvcmZ1bHxlbnwxfHx8fDE3NzI2NDQwMjl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "A nostalgic journey through holographic landscapes.",
    category: "Digital Art",
    dimensions: "3840 x 2160 px",
    year: 2026,
  },
  {
    id: "6",
    title: "Binary Sunset",
    artist: "James Foster",
    price: 2200,
    image: "https://images.unsplash.com/photo-1770760143013-9e8ea5defef9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbGFuZHNjYXBlJTIwc3Vuc2V0JTIwdmlicmFudHxlbnwxfHx8fDE3NzI2NDQwMjl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Where nature meets code in perfect harmony.",
    category: "Digital Art",
    dimensions: "4000 x 2500 px",
    year: 2025,
  },
];

export const ArtworkProvider = ({ children }: { children: ReactNode }) => {
  const [artworks, setArtworks] = useState<Artwork[]>(initialArtworks);

  const addArtwork = (artwork: Omit<Artwork, "id">) => {
    // If no image is provided, use a random placeholder from our collection
    const placeholderImages = [
      "https://images.unsplash.com/photo-1771875797343-81b2beb5e7c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwZGlnaXRhbCUyMGFic3RyYWN0JTIwYXJ0JTIwbmVvbnxlbnwxfHx8fDE3NzI2NDQwMjd8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1716889033775-b93550f8247b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMGFic3RyYWN0JTIwcGFpbnRpbmclMjBtb2Rlcm58ZW58MXx8fHwxNzcyNjQ0MDI4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1639342477306-7b8a5c4965b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnB1bmslMjBuZW9uJTIwbGlnaHRzJTIwYXJ0fGVufDF8fHx8MTc3MjY0NDAyOHww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1658988958556-72342117610f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob2xvZ3JhcGhpYyUyMGRpZ2l0YWwlMjBhYnN0cmFjdHxlbnwxfHx8fDE3NzI2NDQwMjl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1759266585472-2e4f017be2d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnZW5lcmF0aXZlJTIwYXJ0JTIwcGF0dGVybnMlMjBjb2xvcmZ1bHxlbnwxfHx8fDE3NzI2NDQwMjl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1770760143013-9e8ea5defef9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbGFuZHNjYXBlJTIwc3Vuc2V0JTIwdmlicmFudHxlbnwxfHx8fDE3NzI2NDQwMjl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    ];
    
    const newArtwork: Artwork = {
      ...artwork,
      id: Date.now().toString(),
      image: artwork.image || placeholderImages[Math.floor(Math.random() * placeholderImages.length)],
    };
    setArtworks((prev) => [newArtwork, ...prev]);
  };

  const getArtworkById = (id: string) => {
    return artworks.find((artwork) => artwork.id === id);
  };

  return (
    <ArtworkContext.Provider value={{ artworks, addArtwork, getArtworkById }}>
      {children}
    </ArtworkContext.Provider>
  );
};

export const useArtwork = () => {
  const context = useContext(ArtworkContext);
  if (!context) {
    throw new Error("useArtwork must be used within ArtworkProvider");
  }
  return context;
};