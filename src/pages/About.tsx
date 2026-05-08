import { motion } from "framer-motion";
import { CheckCircle, Award, Users, Wrench, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <main className="min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-card border-b border-border">
        <div className="container py-3 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link> / <span className="text-foreground font-medium">About Us</span>
        </div>
      </div>

      {/* Hero */}
      <section
        className="relative text-primary-foreground py-16"
        style={{
          backgroundImage: "url('https://annapurnaagroindustries.com/wp-content/uploads/2025/04/4-10.jpg')",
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
            About Annapurna Agro Industries
          </motion.h1>
          <p className="text-lg opacity-80 max-w-2xl mx-auto">
            Empowering Farmers, Enhancing Agriculture!
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="py-12">
        <div className="container max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              For the first time in Telangana, Annapurna Agro Industries, an <strong className="text-foreground">ISO-certified and government-approved</strong> company, is manufacturing Tractor Mounted Sprayers. In addition, we offer various other agricultural equipment that are highly beneficial for farmers.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              For more details, please contact: <a href="tel:+919885291682" className="text-primary font-semibold">9885291682</a>
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-12 bg-card">
        <div className="container max-w-4xl">
          <h2 className="text-2xl font-bold text-foreground mb-6">Our Mission</h2>
          <ul className="space-y-4">
            {[
              "To deliver high-quality farming equipment that meets international standards.",
              "To support farmers in achieving higher yields with minimal effort.",
              "To continuously innovate and bring cost-effective solutions to the agricultural community.",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-secondary mt-0.5 shrink-0" />
                <span className="text-muted-foreground">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12">
        <div className="container max-w-4xl">
          <h2 className="text-2xl font-bold text-foreground mb-6">Why Choose Us?</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {[
              "High-Quality Farming Tools",
              "Durable and Long-lasting Products",
              "Advanced Technology and Innovation",
              "Affordable Pricing",
              "Excellent Customer Support",
            ].map((item) => (
              <motion.div
                key={item}
                whileHover={{ y: -2 }}
                className="flex items-center gap-3 p-4 bg-card border border-border rounded-xl"
              >
                <CheckCircle className="h-5 w-5 text-green-500 shrink-0" />
                <span className="text-sm font-medium text-foreground">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Expertise */}
      <section className="py-12 bg-card">
        <div className="container max-w-4xl">
          <h2 className="text-2xl font-bold text-foreground mb-6">Our Expertise</h2>
          <p className="text-muted-foreground mb-6">We specialize in manufacturing a wide range of agricultural equipment, including:</p>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
            {["Chaff Cutters", "Power Weeders", "Seed Drills", "Rotavators", "Multi-Crop Threshers", "Harvesting Machines"].map((item) => (
              <div key={item} className="flex items-center gap-2 p-3 bg-background border border-border rounded-lg">
                <Wrench className="h-4 w-4 text-primary shrink-0" />
                <span className="text-sm text-foreground">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-primary text-primary-foreground">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { num: "40+", label: "Products", icon: Wrench },
              { num: "1000+", label: "Happy Farmers", icon: Users },
              { num: "ISO", label: "Certified", icon: Award },
              { num: "1 Year", label: "Warranty", icon: CheckCircle },
            ].map((stat) => (
              <motion.div key={stat.label} whileHover={{ scale: 1.05 }}>
                <stat.icon className="h-8 w-8 mx-auto mb-2 text-secondary" />
                <p className="text-2xl font-bold text-secondary">{stat.num}</p>
                <p className="text-sm opacity-70">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="py-12">
        <div className="container max-w-2xl text-center">
          <blockquote className="text-xl md:text-2xl font-bold text-foreground italic mb-4">
            "When Farmers Grow, the Nation Grows."
          </blockquote>
          <p className="text-muted-foreground">
            Our dedicated team of engineers and experts work tirelessly to design and manufacture products that help farmers reduce labor costs and maximize productivity.
          </p>
          <p className="mt-6 text-sm text-muted-foreground">
            Join us in transforming the future of Indian agriculture with innovation and technology!
          </p>
        </div>
      </section>
    </main>
  );
};

export default About;
