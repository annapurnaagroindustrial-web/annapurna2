import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

const AccountWishlist = () => {
  return (
    <div className="space-y-4">
      <div className="bg-card border border-border rounded-lg p-4">
        <h1 className="text-lg font-semibold text-foreground">My Wishlist</h1>
      </div>
      <div className="bg-card border border-border rounded-lg p-12 text-center">
        <Heart className="h-16 w-16 mx-auto mb-4 text-muted-foreground/30" />
        <h3 className="font-semibold text-foreground mb-1">Your wishlist is empty</h3>
        <p className="text-sm text-muted-foreground mb-4">Save items you love to buy later.</p>
        <Link to="/shop" className="text-primary text-sm font-medium hover:underline">
          Explore Products →
        </Link>
      </div>
    </div>
  );
};

export default AccountWishlist;
