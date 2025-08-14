import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-white border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid md:grid-cols-4 gap-8">
        <div>
          <p className="text-xl font-bold text-primary">FreelanceHub</p>
          <p className="text-sm text-text-secondary mt-2">Connecting clients and freelancers with speed and trust.</p>
        </div>
        <div>
          <p className="font-semibold text-text-primary mb-3">Explore</p>
          <ul className="space-y-2 text-sm">
            <li><Link to="#" className="text-text-secondary hover:text-primary">Find Work</Link></li>
            <li><Link to="#" className="text-text-secondary hover:text-primary">Hire Talent</Link></li>
            <li><Link to="#" className="text-text-secondary hover:text-primary">Categories</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-text-primary mb-3">Resources</p>
          <ul className="space-y-2 text-sm">
            <li><Link to="#" className="text-text-secondary hover:text-primary">Help Center</Link></li>
            <li><Link to="#" className="text-text-secondary hover:text-primary">Guides</Link></li>
            <li><Link to="#" className="text-text-secondary hover:text-primary">Safety</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-text-primary mb-3">Company</p>
          <ul className="space-y-2 text-sm">
            <li><Link to="#" className="text-text-secondary hover:text-primary">About</Link></li>
            <li><Link to="#" className="text-text-secondary hover:text-primary">Contact</Link></li>
            <li><Link to="#" className="text-text-secondary hover:text-primary">Terms & Privacy</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-xs text-text-secondary flex items-center justify-between">
          <span>© {new Date().getFullYear()} FreelanceHub</span>
          <span>Built For You</span>
        </div>
      </div>
    </footer>
  );
}
