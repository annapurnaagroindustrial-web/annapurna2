import { useState, useRef } from "react";
import { Upload, X, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ImageUploadProps {
  value: string;
  onChange: (url: string) => void;
  label?: string;
}

const compressImage = (file: File, maxSizeKB = 15): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let { width, height } = img;

        // Scale down if very large
        const MAX_DIM = 800;
        if (width > MAX_DIM || height > MAX_DIM) {
          const ratio = Math.min(MAX_DIM / width, MAX_DIM / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d")!;
        ctx.drawImage(img, 0, 0, width, height);

        // Binary search for quality that gets us under maxSizeKB
        let low = 0.01, high = 0.9, result = "";
        for (let i = 0; i < 10; i++) {
          const mid = (low + high) / 2;
          const dataUrl = canvas.toDataURL("image/webp", mid);
          const sizeKB = (dataUrl.length * 3) / 4 / 1024;
          result = dataUrl;
          if (sizeKB > maxSizeKB) {
            high = mid;
          } else {
            low = mid;
          }
        }

        // Final check — if still too large, scale down further
        const finalSizeKB = (result.length * 3) / 4 / 1024;
        if (finalSizeKB > maxSizeKB) {
          const scale = Math.sqrt(maxSizeKB / finalSizeKB) * 0.9;
          canvas.width = Math.round(width * scale);
          canvas.height = Math.round(height * scale);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          result = canvas.toDataURL("image/webp", 0.3);
        }

        resolve(result);
      };
      img.onerror = reject;
      img.src = e.target?.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

const ImageUpload = ({ value, onChange, label = "Upload Image" }: ImageUploadProps) => {
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLoading(true);
    try {
      const compressed = await compressImage(file, 15);
      const sizeKB = ((compressed.length * 3) / 4 / 1024).toFixed(1);
      console.log(`Compressed to ${sizeKB}KB`);
      onChange(compressed);
    } catch {
      console.error("Image compression failed");
    } finally {
      setLoading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFile}
        className="hidden"
      />
      {value ? (
        <div className="relative w-full aspect-video rounded-lg overflow-hidden border border-border bg-muted">
          <img src={value} alt="Preview" className="w-full h-full object-contain" />
          <button
            onClick={() => onChange("")}
            className="absolute top-2 right-2 p-1 bg-destructive text-destructive-foreground rounded-full hover:opacity-80"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={loading}
          className="w-full flex flex-col items-center justify-center gap-2 py-8 border-2 border-dashed border-border rounded-lg hover:border-primary/50 hover:bg-muted/50 transition-colors text-muted-foreground"
        >
          {loading ? (
            <Loader2 className="h-8 w-8 animate-spin" />
          ) : (
            <Upload className="h-8 w-8" />
          )}
          <span className="text-sm font-medium">{loading ? "Compressing..." : label}</span>
          <span className="text-xs">Auto-compressed to ~15KB</span>
        </button>
      )}
      {value && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => inputRef.current?.click()}
          disabled={loading}
          className="w-full"
        >
          {loading ? "Compressing..." : "Change Image"}
        </Button>
      )}
    </div>
  );
};

export default ImageUpload;
