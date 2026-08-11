import { useState, useRef } from "react";
import { Upload, X, Loader2, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ImageUploadProps {
  values: string[];
  onChange: (urls: string[]) => void;
  label?: string;
  maxImages?: number;
  maxSizeKB?: number;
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

const ImageUpload = ({
  values,
  onChange,
  label = "Upload Images",
  maxImages = 6,
  maxSizeKB = 80,
}: ImageUploadProps) => {
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const moveImage = (fromIndex: number, toIndex: number) => {
    if (toIndex < 0 || toIndex >= values.length) return;
    const reordered = [...values];
    const [image] = reordered.splice(fromIndex, 1);
    reordered.splice(toIndex, 0, image);
    onChange(reordered);
  };

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const availableSlots = Math.max(maxImages - values.length, 0);
    const filesToProcess = files.slice(0, availableSlots);
    if (filesToProcess.length === 0) {
      if (inputRef.current) inputRef.current.value = "";
      return;
    }

    setLoading(true);
    try {
      const compressedImages = await Promise.all(
        filesToProcess.map((file) => compressImage(file, maxSizeKB))
      );
      onChange([...values, ...compressedImages]);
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
        multiple
        accept="image/*"
        onChange={handleFile}
        className="hidden"
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={loading || values.length >= maxImages}
        className="w-full flex flex-col items-center justify-center gap-2 py-8 border-2 border-dashed border-border rounded-lg hover:border-primary/50 hover:bg-muted/50 transition-colors text-muted-foreground disabled:opacity-60"
      >
        {loading ? (
          <Loader2 className="h-8 w-8 animate-spin" />
        ) : (
          <Upload className="h-8 w-8" />
        )}
        <span className="text-sm font-medium">{loading ? "Compressing..." : label}</span>
        <span className="text-xs">Auto-compressed to ~{maxSizeKB}KB each</span>
      </button>

      {values.length > 0 && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {values.map((url, idx) => (
            <div
              key={`${url.slice(0, 32)}-${idx}`}
              className="overflow-hidden rounded-lg border border-border bg-card"
            >
              <div className="relative aspect-video bg-muted">
                <img src={url} alt={`Product image ${idx + 1}`} className="h-full w-full object-contain" />
                <span className="absolute left-2 top-2 rounded-full bg-foreground/80 px-2 py-1 text-[10px] font-semibold text-background">
                  {idx === 0 ? "Primary image" : `Image ${idx + 1}`}
                </span>
                <button
                  onClick={() => onChange(values.filter((_, i) => i !== idx))}
                  className="absolute right-2 top-2 rounded-full bg-destructive p-1 text-destructive-foreground hover:opacity-80"
                  type="button"
                  aria-label={`Remove image ${idx + 1}`}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-border p-2">
                <span className="text-xs text-muted-foreground">Position {idx + 1} of {values.length}</span>
                <div className="flex gap-1">
                  <Button type="button" variant="outline" size="icon" className="h-8 w-8" onClick={() => moveImage(idx, idx - 1)} disabled={idx === 0} aria-label={`Move image ${idx + 1} left`}>
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button type="button" variant="outline" size="icon" className="h-8 w-8" onClick={() => moveImage(idx, idx + 1)} disabled={idx === values.length - 1} aria-label={`Move image ${idx + 1} right`}>
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {values.length > 0 && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => inputRef.current?.click()}
          disabled={loading || values.length >= maxImages}
          className="w-full"
        >
          {loading ? "Compressing..." : values.length >= maxImages ? `Limit reached (${maxImages})` : "Add More Images"}
        </Button>
      )}
    </div>
  );
};

export default ImageUpload;
