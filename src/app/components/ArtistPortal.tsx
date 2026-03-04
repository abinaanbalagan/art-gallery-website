import { useState } from "react";
import { motion } from "motion/react";
import { Upload, Palette, Sparkles, X, Image as ImageIcon } from "lucide-react";
import { useArtwork } from "../contexts/ArtworkContext";
import { useNavigate } from "react-router";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { toast } from "sonner";

export function ArtistPortal() {
  const { addArtwork } = useArtwork();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    artist: "",
    price: "",
    description: "",
    category: "",
    dimensions: "",
    year: new Date().getFullYear().toString(),
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");

  const categories = ["Digital Art", "3D Art", "AI Art", "Generative Art", "Photography", "Mixed Media"];

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Check if file is an image
      if (!file.type.startsWith("image/")) {
        toast.error("Please select a valid image file");
        return;
      }

      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast.error("Image size should be less than 5MB");
        return;
      }

      setImageFile(file);
      
      // Create preview URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.artist || !formData.price || !formData.category) {
      toast.error("Please fill in all required fields");
      return;
    }

    addArtwork({
      title: formData.title,
      artist: formData.artist,
      price: parseFloat(formData.price),
      image: imagePreview || "",
      description: formData.description,
      category: formData.category,
      dimensions: formData.dimensions || "Digital",
      year: parseInt(formData.year),
    });

    toast.success("Artwork posted successfully!", {
      description: "Your artwork is now available in the gallery",
    });

    setTimeout(() => {
      navigate("/gallery");
    }, 1500);
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-12 text-center"
        >
          <div className="w-20 h-20 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Palette className="w-10 h-10" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Artist Portal
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Share your digital masterpieces with collectors worldwide
          </p>
        </motion.div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-black/50 border border-cyan-500/20 rounded-2xl p-8"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Upload Section */}
            <div>
              {!imagePreview ? (
                <label
                  htmlFor="artwork-upload"
                  className="border-2 border-dashed border-cyan-500/30 rounded-xl p-8 text-center hover:border-cyan-500/50 transition-colors cursor-pointer group block"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-cyan-500/20 to-purple-600/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <Upload className="w-8 h-8 text-cyan-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">Upload Your Artwork</h3>
                  <p className="text-gray-400 text-sm mb-2">
                    Click to select an image file
                  </p>
                  <p className="text-gray-500 text-xs">
                    Supported formats: JPG, PNG, GIF, WebP (Max 5MB)
                  </p>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                    id="artwork-upload"
                  />
                </label>
              ) : (
                <div className="border-2 border-cyan-500/30 rounded-xl p-4">
                  <div className="relative aspect-video rounded-lg overflow-hidden mb-4">
                    <img
                      src={imagePreview}
                      alt="Artwork Preview"
                      className="w-full h-full object-contain bg-black"
                    />
                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      className="absolute top-2 right-2 bg-red-500 hover:bg-red-600"
                      onClick={removeImage}
                    >
                      <X className="w-4 h-4 mr-1" />
                      Remove
                    </Button>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-sm text-green-400">
                    <ImageIcon className="w-4 h-4" />
                    <span>Image uploaded successfully</span>
                  </div>
                </div>
              )}
            </div>

            {/* Artwork Details */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="title" className="text-white">
                  Artwork Title <span className="text-red-400">*</span>
                </Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => handleChange("title", e.target.value)}
                  placeholder="Enter artwork title"
                  className="bg-black/50 border-cyan-500/20 focus:border-cyan-500/50 text-white"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="artist" className="text-white">
                  Artist Name <span className="text-red-400">*</span>
                </Label>
                <Input
                  id="artist"
                  value={formData.artist}
                  onChange={(e) => handleChange("artist", e.target.value)}
                  placeholder="Your name"
                  className="bg-black/50 border-cyan-500/20 focus:border-cyan-500/50 text-white"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="price" className="text-white">
                  Price (USD) <span className="text-red-400">*</span>
                </Label>
                <Input
                  id="price"
                  type="number"
                  min="0"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) => handleChange("price", e.target.value)}
                  placeholder="0.00"
                  className="bg-black/50 border-cyan-500/20 focus:border-cyan-500/50 text-white"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category" className="text-white">
                  Category <span className="text-red-400">*</span>
                </Label>
                <Select value={formData.category} onValueChange={(value) => handleChange("category", value)}>
                  <SelectTrigger className="bg-black/50 border-cyan-500/20 focus:border-cyan-500/50 text-white">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-900 border-cyan-500/20">
                    {categories.map((cat) => (
                      <SelectItem key={cat} value={cat} className="text-white hover:bg-cyan-500/10">
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="dimensions" className="text-white">
                  Dimensions
                </Label>
                <Input
                  id="dimensions"
                  value={formData.dimensions}
                  onChange={(e) => handleChange("dimensions", e.target.value)}
                  placeholder="e.g., 3840 x 2160 px"
                  className="bg-black/50 border-cyan-500/20 focus:border-cyan-500/50 text-white"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="year" className="text-white">
                  Year
                </Label>
                <Input
                  id="year"
                  type="number"
                  min="1900"
                  max={new Date().getFullYear()}
                  value={formData.year}
                  onChange={(e) => handleChange("year", e.target.value)}
                  className="bg-black/50 border-cyan-500/20 focus:border-cyan-500/50 text-white"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" className="text-white">
                Description
              </Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => handleChange("description", e.target.value)}
                placeholder="Describe your artwork, inspiration, and techniques..."
                rows={4}
                className="bg-black/50 border-cyan-500/20 focus:border-cyan-500/50 text-white resize-none"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-6 flex gap-4">
              <Button
                type="submit"
                className="flex-1 bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white border-0"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Post Artwork
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate("/gallery")}
                className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10"
              >
                Cancel
              </Button>
            </div>
          </form>
        </motion.div>

        {/* Info Cards */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="grid md:grid-cols-3 gap-6 mt-8"
        >
          {[
            { title: "Global Reach", desc: "Connect with collectors worldwide" },
            { title: "Fair Pricing", desc: "You set your own prices" },
            { title: "Instant Listing", desc: "Your art goes live immediately" },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-black/30 border border-cyan-500/20 rounded-xl p-6 text-center"
            >
              <h3 className="text-white font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-400 text-sm">{item.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}