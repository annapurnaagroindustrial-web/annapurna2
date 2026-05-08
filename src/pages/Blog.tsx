import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, User, ArrowRight } from "lucide-react";

const blogPosts = [
  {
    id: "ensuring-quality-and-freshness",
    title: "Ensuring Quality and Freshness: The Annapurna Agro Industries Approach",
    excerpt: "At Annapurna Agro Industries, we understand that quality and freshness are crucial not only in agriculture but also in the tools and equipment that farmers rely on. High-quality, reliable tools are essential for ensuring that farming operations run smoothly.",
    image: "https://annapurnaagroindustries.com/wp-content/uploads/2025/04/ChatGPT-Image-Apr-21-2025-03_38_37-PM.png",
    date: "April 21, 2025",
    categories: ["Agriculture", "Annapurna Agro Industries"],
  },
  {
    id: "best-choice-for-farmers",
    title: "Why Annapurna Agro Industries is the Best Choice for Farmers?",
    excerpt: "In today's competitive farming industry, choosing the right agricultural equipment plays a vital role in improving productivity and efficiency. Annapurna Agro Industries stands out as the leading brand trusted by farmers nationwide.",
    image: "https://annapurnaagroindustries.com/wp-content/uploads/2025/03/A-vibrant-agricultural-scene.webp",
    date: "March 14, 2025",
    categories: ["Agriculture", "Farm Equipment", "Modern Equipment"],
  },
  {
    id: "quality-farming-tools-productivity",
    title: "Why Quality Farming Tools are Important for Higher Productivity",
    excerpt: "In today's fast-paced agricultural industry, using high-quality farming tools is not a luxury but a necessity. Farmers who aim for higher crop yield and better productivity must understand the importance of investing in advanced and durable agricultural equipment.",
    image: "https://annapurnaagroindustries.com/wp-content/uploads/2025/03/farming_tools_productivity_1792x1024.png",
    date: "March 13, 2025",
    categories: ["Agriculture", "Farm Equipment"],
  },
  {
    id: "top-5-farm-equipment",
    title: "Top 5 Must-Have Farm Equipment for Every Indian Farmer",
    excerpt: "In today's modern era, agriculture is not just about hard work but also about smart work. With the right farming equipment, farmers can increase productivity, reduce effort, and get better crop yield.",
    image: "https://annapurnaagroindustries.com/wp-content/uploads/2025/03/ChatGPT-Image-Apr-21-2025-02_41_04-PM.png",
    date: "March 13, 2025",
    categories: ["Agriculture", "Farm Equipment"],
  },
  {
    id: "revolutionizing-indian-agriculture",
    title: "Revolutionizing Indian Agriculture with Modern Equipment",
    excerpt: "India's agricultural landscape is evolving at a rapid pace, thanks to the integration of modern farming equipment. With the country's vast population depending on agriculture for sustenance and employment, adopting advanced tools and machinery has become essential.",
    image: "https://annapurnaagroindustries.com/wp-content/uploads/2025/03/ChatGPT-Image-Apr-21-2025-02_45_00-PM.png",
    date: "March 13, 2025",
    categories: ["Agriculture", "Modern Equipment"],
  },
];

const Blog = () => {
  return (
    <main className="min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-card border-b border-border">
        <div className="container py-3 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link> / <span className="text-foreground font-medium">Blog</span>
        </div>
      </div>

      {/* Hero */}
      <section
        className="relative text-primary-foreground py-16"
        style={{
          backgroundImage: "url('https://annapurnaagroindustries.com/wp-content/uploads/2025/03/A-vibrant-agricultural-scene.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-primary/85" />
        <div className="container relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Our Blog
          </motion.h1>
          <p className="text-lg opacity-80">Latest insights on farming equipment and agriculture</p>
        </div>
      </section>

      {/* Blog grid */}
      <section className="py-12">
        <div className="container max-w-5xl">
          <div className="grid md:grid-cols-2 gap-6">
            {blogPosts.map((post, i) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-shadow ${i === 0 ? "md:col-span-2" : ""}`}
              >
                <div className={`${i === 0 ? "md:flex" : ""}`}>
                  <div className={`${i === 0 ? "md:w-1/2" : ""} overflow-hidden`}>
                    <img
                      src={post.image}
                      alt={post.title}
                      className={`w-full ${i === 0 ? "h-64 md:h-full" : "h-48"} object-cover hover:scale-105 transition-transform duration-300`}
                    />
                  </div>
                  <div className={`p-6 ${i === 0 ? "md:w-1/2 md:flex md:flex-col md:justify-center" : ""}`}>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {post.categories.map((cat) => (
                        <span key={cat} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium">
                          {cat}
                        </span>
                      ))}
                    </div>
                    <h2 className={`font-bold text-foreground mb-3 ${i === 0 ? "text-xl" : "text-lg"}`}>
                      {post.title}
                    </h2>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" /> {post.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <User className="h-3 w-3" /> Admin
                        </span>
                      </div>
                      <span className="flex items-center gap-1 text-sm font-semibold text-primary cursor-pointer hover:underline">
                        Read More <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Blog;
