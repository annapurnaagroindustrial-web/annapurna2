import { useState } from "react";
import { useProducts } from "@/hooks/useProducts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface Category {
  id: string;
  name: string;
  productCount: number;
}

const AdminCategories = () => {
  const { products } = useProducts();
  const uniqueCategories = [...new Set(products.map((p) => p.category))];
  const [categories, setCategories] = useState<Category[]>(
    uniqueCategories.map((c, i) => ({
      id: String(i + 1),
      name: c as string,
      productCount: products.filter((p) => p.category === c).length,
    }))
  );
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const { toast } = useToast();

  const handleSave = () => {
    if (!name.trim()) { toast({ title: "Name required", variant: "destructive" }); return; }
    if (editingId) {
      setCategories((prev) => prev.map((c) => (c.id === editingId ? { ...c, name } : c)));
      toast({ title: "Category updated" });
    } else {
      setCategories((prev) => [...prev, { id: String(Date.now()), name, productCount: 0 }]);
      toast({ title: "Category added" });
    }
    setName(""); setEditingId(null); setDialogOpen(false);
  };

  const handleEdit = (cat: Category) => { setEditingId(cat.id); setName(cat.name); setDialogOpen(true); };
  const handleDelete = (id: string) => { setCategories((prev) => prev.filter((c) => c.id !== id)); toast({ title: "Category deleted" }); };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Categories</h1>
          <p className="text-sm text-muted-foreground">{categories.length} categories</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={(o) => { setDialogOpen(o); if (!o) { setName(""); setEditingId(null); } }}>
          <DialogTrigger asChild>
            <Button><Plus className="h-4 w-4 mr-2" /> Add Category</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>{editingId ? "Edit" : "Add"} Category</DialogTitle></DialogHeader>
            <div className="space-y-4 mt-4">
              <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Category name" />
              <Button onClick={handleSave} className="w-full">{editingId ? "Update" : "Add"}</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left p-3 font-medium text-muted-foreground">Name</th>
              <th className="text-center p-3 font-medium text-muted-foreground">Products</th>
              <th className="text-center p-3 font-medium text-muted-foreground w-24">Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat) => (
              <tr key={cat.id} className="border-b border-border last:border-0 hover:bg-muted/50">
                <td className="p-3 font-medium text-foreground">{cat.name}</td>
                <td className="p-3 text-center text-muted-foreground">{cat.productCount}</td>
                <td className="p-3 text-center">
                  <div className="flex items-center justify-center gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleEdit(cat)}><Pencil className="h-3.5 w-3.5" /></Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => handleDelete(cat.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminCategories;
