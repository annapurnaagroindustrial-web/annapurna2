import { useState } from "react";
import { Product } from "@/data/products";
import { useProducts, addProduct, updateProduct, deleteProduct } from "@/hooks/useProducts";
import ImageUpload from "@/components/admin/ImageUpload";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Trash2, Plus, Pencil, Search, Loader2, Star } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { slugify } from "@/lib/utils";
import { getYouTubeEmbedUrl } from "@/lib/youtube";
import { createDefaultTestimonials } from "@/data/testimonials";

const AdminProducts = () => {
  const { products: productsList, categoryNames, loading: productsLoading } = useProducts();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [stockFilter, setStockFilter] = useState("all");
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  const [form, setForm] = useState({
    name: "", slug: "", category: "", images: [] as string[], description: "", features: [""] as string[], inStock: true, youtubeUrl: "", videoPlayback: "click", rating: 4.5, reviews: 0, testimonials: createDefaultTestimonials(),
  });

  const resetForm = () => {
    setForm({ name: "", slug: "", category: "", images: [], description: "", features: [""], inStock: true, youtubeUrl: "", videoPlayback: "click", rating: 4.5, reviews: 0, testimonials: createDefaultTestimonials() });
    setEditingProduct(null);
  };

  const openEditDialog = (product: Product) => {
    setEditingProduct(product);
    setForm({
      name: product.name,
      slug: product.slug || "",
      category: product.category,
      images: product.images && product.images.length > 0
        ? product.images
        : [product.image, ...(product.image2 ? [product.image2] : [])],
      description: product.description,
      features: product.features?.length ? [...product.features] : [""],
      inStock: product.inStock,
      youtubeUrl: product.youtubeUrl || "",
      videoPlayback: product.videoAutoplay ? (product.videoMuted === false ? "autoplay-sound" : "autoplay-muted") : "click",
      rating: product.rating ?? 4.5,
      reviews: product.reviews ?? 0,
      testimonials: product.testimonials?.length ? product.testimonials.map((item) => ({ ...item })) : createDefaultTestimonials(),
    });
    setDialogOpen(true);
  };

  const handleSave = async () => {
    if (!form.name || !form.category || form.images.length === 0) {
      toast({ title: "Please fill all required fields", variant: "destructive" });
      return;
    }
    if (form.youtubeUrl.trim() && !getYouTubeEmbedUrl(form.youtubeUrl)) {
      toast({
        title: "Invalid YouTube link",
        description: "Paste a YouTube watch, share, Shorts, Live, or embed URL.",
        variant: "destructive",
      });
      return;
    }
    setSaving(true);
    try {
      const productData = {
        name: form.name,
        slug: form.slug.trim() || slugify(form.name),
        category: form.category,
        image: form.images[0],
        image2: form.images[1],
        images: form.images,
        description: form.description,
        features: form.features.map((feature) => feature.trim()).filter(Boolean),
        inStock: form.inStock,
        rating: Math.min(5, Math.max(4.5, Number(form.rating) || 4.5)),
        reviews: Math.max(0, Number(form.reviews) || 0),
        testimonials: form.testimonials
          .map((item) => ({ ...item, rating: Math.min(5, Math.max(1, Number(item.rating) || 5)) }))
          .filter((item) => item.name.trim() && item.message.trim()),
        youtubeUrl: form.youtubeUrl.trim(),
        videoAutoplay: form.videoPlayback !== "click",
        videoMuted: form.videoPlayback !== "autoplay-sound",
      };

      if (editingProduct) {
        await updateProduct(editingProduct.id, productData);
        toast({ title: "Product updated!" });
      } else {
        await addProduct(productData);
        toast({ title: "Product added!" });
      }
      resetForm();
      setDialogOpen(false);
    } catch (e: any) {
      console.error("Error saving product:", e);
      toast({ title: "Error saving product", description: e.message, variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteProduct(id);
      toast({ title: "Product deleted" });
    } catch (e: any) {
      toast({ title: "Error deleting product", description: e.message, variant: "destructive" });
    }
  };

  const inventoryCounts = productsList.reduce(
    (acc, p) => {
      if (p.inStock) {
        acc.inStock += 1;
      } else {
        acc.outOfStock += 1;
      }
      return acc;
    },
    { inStock: 0, outOfStock: 0 }
  );

  const filtered = productsList.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory = categoryFilter === "all" || p.category === categoryFilter;
    const matchStock =
      stockFilter === "all" ||
      (stockFilter === "in-stock" && p.inStock) ||
      (stockFilter === "out-of-stock" && !p.inStock);
    return matchSearch && matchCategory && matchStock;
  });

  if (productsLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Products</h1>
          <p className="text-sm text-muted-foreground">{productsList.length} total products</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={(o) => { setDialogOpen(o); if (!o) resetForm(); }}>
          <DialogTrigger asChild>
            <Button><Plus className="h-4 w-4 mr-2" /> Add Product</Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingProduct ? "Edit Product" : "Add New Product"}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4 pb-1">
              <div>
                <Label>Name *</Label>
                <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Product name" />
              </div>
              <div>
                <Label>Custom URL / Slug (Optional)</Label>
                <Input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} placeholder="e.g. 2-in-1-sprayer" />
                <p className="text-[11px] text-muted-foreground mt-1">
                  If left blank, it will be automatically generated as: <span className="font-mono text-foreground bg-muted px-1.5 py-0.5 rounded">{form.name ? slugify(form.name) : "product-name"}</span>
                </p>
              </div>
              <div>
                <Label>Category *</Label>
                <Select value={form.category} onValueChange={(val) => setForm({ ...form, category: val })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categoryNames.map((c) => (
                      <SelectItem key={c} value={c}>{c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Product Images *</Label>
                <ImageUpload
                  values={form.images}
                  onChange={(urls) => setForm({ ...form, images: urls })}
                  maxImages={6}
                  maxSizeKB={80}
                  label="Upload Product Images"
                />
              </div>
              <div>
                <Label>Description</Label>
                <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Product description" rows={3} />
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <Label>Key Features</Label>
                    <p className="mt-1 text-[11px] text-muted-foreground">Add each product feature as a separate block.</p>
                  </div>
                  <Button type="button" variant="outline" size="sm" onClick={() => setForm({ ...form, features: [...form.features, ""] })}>
                    <Plus className="mr-1 h-3.5 w-3.5" /> Add Feature
                  </Button>
                </div>
                {form.features.map((feature, index) => (
                  <div key={index} className="rounded-xl border border-border p-3">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-primary">Feature {index + 1}</span>
                      <Button type="button" variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={() => setForm({ ...form, features: form.features.length === 1 ? [""] : form.features.filter((_, itemIndex) => itemIndex !== index) })} aria-label={`Remove feature ${index + 1}`}>
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                    <Input value={feature} onChange={(e) => setForm({ ...form, features: form.features.map((item, itemIndex) => itemIndex === index ? e.target.value : item) })} placeholder={`Enter feature ${index + 1}`} />
                  </div>
                ))}
              </div>
              <div>
                <Label>Inventory Status</Label>
                <Select
                  value={form.inStock ? "in-stock" : "out-of-stock"}
                  onValueChange={(val) => setForm({ ...form, inStock: val === "in-stock" })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select stock status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="in-stock">In Stock</SelectItem>
                    <SelectItem value="out-of-stock">Out of Stock</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="rounded-xl border border-border bg-muted/30 p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 fill-secondary text-secondary" />
                  <Label>Customer Rating</Label>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="product-rating" className="text-xs text-muted-foreground">Rating (4.5–5.0)</Label>
                    <Input id="product-rating" type="number" min="4.5" max="5" step="0.1" value={form.rating} onChange={(e) => setForm({ ...form, rating: Math.min(5, Math.max(4.5, Number(e.target.value) || 4.5)) })} />
                  </div>
                  <div>
                    <Label htmlFor="product-reviews" className="text-xs text-muted-foreground">Number of reviews</Label>
                    <Input id="product-reviews" type="number" min="0" step="1" value={form.reviews} onChange={(e) => setForm({ ...form, reviews: Number(e.target.value) })} />
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <Label>Telugu Farmer Testimonials</Label>
                    <p className="mt-1 text-[11px] text-muted-foreground">Shown as an auto-scrolling section on this product page.</p>
                  </div>
                  <Button type="button" variant="outline" size="sm" onClick={() => setForm({ ...form, testimonials: [...form.testimonials, { name: "", location: "ఆంధ్రప్రదేశ్", message: "", rating: 5 }] })}>
                    <Plus className="mr-1 h-3.5 w-3.5" /> Add
                  </Button>
                </div>
                {form.testimonials.map((testimonial, index) => (
                  <div key={index} className="rounded-xl border border-border p-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-primary">Testimonial {index + 1}</span>
                      <Button type="button" variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={() => setForm({ ...form, testimonials: form.testimonials.filter((_, itemIndex) => itemIndex !== index) })} aria-label={`Remove testimonial ${index + 1}`}>
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <Input value={testimonial.name} lang="te" placeholder="రైతు పేరు" onChange={(e) => setForm({ ...form, testimonials: form.testimonials.map((item, itemIndex) => itemIndex === index ? { ...item, name: e.target.value } : item) })} />
                      <Input value={testimonial.location} lang="te" placeholder="జిల్లా, ఆంధ్రప్రదేశ్" onChange={(e) => setForm({ ...form, testimonials: form.testimonials.map((item, itemIndex) => itemIndex === index ? { ...item, location: e.target.value } : item) })} />
                    </div>
                    <Textarea value={testimonial.message} lang="te" rows={3} placeholder="తెలుగులో రైతు అభిప్రాయం" onChange={(e) => setForm({ ...form, testimonials: form.testimonials.map((item, itemIndex) => itemIndex === index ? { ...item, message: e.target.value } : item) })} />
                    <Select value={String(testimonial.rating)} onValueChange={(value) => setForm({ ...form, testimonials: form.testimonials.map((item, itemIndex) => itemIndex === index ? { ...item, rating: Number(value) } : item) })}>
                      <SelectTrigger><SelectValue placeholder="Rating" /></SelectTrigger>
                      <SelectContent>
                        {[5, 4, 3, 2, 1].map((value) => <SelectItem key={value} value={String(value)}>{value} Star{value !== 1 ? "s" : ""}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                ))}
              </div>
              <div>
                <Label htmlFor="youtube-url">YouTube Video URL (Optional)</Label>
                <Input
                  id="youtube-url"
                  type="url"
                  inputMode="url"
                  value={form.youtubeUrl}
                  onChange={(e) => setForm({ ...form, youtubeUrl: e.target.value })}
                  placeholder="https://youtu.be/... or https://youtube.com/watch?v=..."
                />
                <p className="text-[11px] text-muted-foreground mt-1">
                  Add or update this link anytime. Watch, share, Shorts, Live, and embed links are supported.
                </p>
              </div>
              {form.youtubeUrl.trim() && (
                <div>
                  <Label>Video Playback</Label>
                  <Select value={form.videoPlayback} onValueChange={(value) => setForm({ ...form, videoPlayback: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose video playback" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="click">Play when visitor clicks</SelectItem>
                      <SelectItem value="autoplay-muted">Autoplay without sound</SelectItem>
                      <SelectItem value="autoplay-sound">Autoplay with sound</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-[11px] text-muted-foreground mt-1">
                    Browsers may block autoplay with sound until the visitor interacts with the page.
                  </p>
                </div>
              )}
              <Button onClick={handleSave} className="w-full" disabled={saving}>
                {saving && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                {editingProduct ? "Update Product" : "Add Product"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-lg border border-border bg-card p-4">
          <p className="text-xs text-muted-foreground uppercase tracking-wide">Total Products</p>
          <p className="text-2xl font-bold text-foreground">{productsList.length}</p>
        </div>
        <div className="rounded-lg border border-border bg-card p-4">
          <p className="text-xs text-muted-foreground uppercase tracking-wide">In Stock</p>
          <p className="text-2xl font-bold text-green-600">{inventoryCounts.inStock}</p>
        </div>
        <div className="rounded-lg border border-border bg-card p-4">
          <p className="text-xs text-muted-foreground uppercase tracking-wide">Out of Stock</p>
          <p className="text-2xl font-bold text-red-600">{inventoryCounts.outOfStock}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categoryNames.map((c) => (
              <SelectItem key={c} value={c}>{c}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={stockFilter} onValueChange={setStockFilter}>
          <SelectTrigger className="w-full sm:w-44">
            <SelectValue placeholder="Stock Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Stock</SelectItem>
            <SelectItem value="in-stock">In Stock</SelectItem>
            <SelectItem value="out-of-stock">Out of Stock</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Products Grid */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-3 font-medium text-muted-foreground w-16">Image</th>
                <th className="text-left p-3 font-medium text-muted-foreground">Name</th>
                <th className="text-left p-3 font-medium text-muted-foreground hidden md:table-cell">Category</th>
                <th className="text-left p-3 font-medium text-muted-foreground hidden md:table-cell">Stock</th>
                <th className="text-center p-3 font-medium text-muted-foreground w-24">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((product) => (
                <tr key={product.id} className="border-b border-border last:border-0 hover:bg-muted/50">
                  <td className="p-3">
                    <img src={product.image} alt={product.name} className="h-10 w-10 rounded object-cover" />
                  </td>
                  <td className="p-3 font-medium text-foreground">{product.name}</td>
                  <td className="p-3 text-muted-foreground hidden md:table-cell">{product.category}</td>
                  <td className="p-3 hidden md:table-cell">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${product.inStock ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                      {product.inStock ? "In Stock" : "Out of Stock"}
                    </span>
                  </td>
                  <td className="p-3 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <Button variant="ghost" size="icon" onClick={() => openEditDialog(product)} className="h-8 w-8">
                        <Pencil className="h-3.5 w-3.5" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(product.id)} className="h-8 w-8 text-destructive hover:text-destructive">
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-muted-foreground">No products found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminProducts;
