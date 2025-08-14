import { useState } from "react";
import { Link } from "react-router-dom";
import Hero from "../components/home/Hero";
import TrustedBar from "../components/home/TrustedBar";
import CategoryPill from "../components/home/CategoryPill";
import ServiceCard from "../components/home/ServiceCard";
import Footer from "../components/layout/Footer";

export default function Home() {
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState("All");
  const categories = ["All", "Development", "Design", "Writing", "Marketing"];
  const items = [
    { title: "React Developer", subtitle: "Frontend • Next.js • Tailwind", rating: "4.9", jobs: 182, cta: "View Profiles" },
    { title: "Django Backend", subtitle: "APIs • DRF • Postgres", rating: "4.8", jobs: 143, cta: "View Profiles" },
    { title: "UI/UX Designer", subtitle: "Figma • Prototyping", rating: "4.7", jobs: 120, cta: "View Profiles" },
    { title: "SEO Specialist", subtitle: "On-page • Strategy", rating: "4.8", jobs: 96, cta: "View Profiles" }
  ];
  const filtered = items.filter(i => i.title.toLowerCase().includes(query.toLowerCase()) || i.subtitle.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="bg-background min-h-screen">
      <Hero onSearch={setQuery} />
      <TrustedBar />
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <h2 className="text-2xl font-bold text-text-primary">Explore categories</h2>
            <div className="flex gap-2 flex-wrap">
              {categories.map(c => (
                <CategoryPill key={c} label={c} active={activeCat === c} onClick={() => setActiveCat(c)} />
              ))}
            </div>
          </div>
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((card, idx) => (
              <ServiceCard key={idx} {...card} />
            ))}
          </div>
        </div>
      </section>
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <h3 className="text-2xl font-bold text-text-primary">Ready to start?</h3>
          <p className="text-text-secondary mt-2">Post a job or create your freelancer profile in minutes.</p>
          <div className="mt-6 flex gap-3 justify-center">
            <Link
              to="/jobs"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}

              className="px-5 py-3 bg-primary hover:bg-primary-hover text-white rounded-lg"
            >
              Post a Job
            </Link>

            <Link
              to="/profile"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}

              className="px-5 py-3 border border-secondary text-secondary hover:bg-secondary hover:text-white rounded-lg"
            >
              Create Profile
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
