import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBolt, faShieldHalved, faClock } from "@fortawesome/free-solid-svg-icons";

export default function TrustedBar() {
  const items = [
    { icon: faBolt, title: "Fast hiring", text: "Post and hire within hours" },
    { icon: faShieldHalved, title: "Secure", text: "Verified profiles and reviews" },
    { icon: faClock, title: "Flexible", text: "Hourly or fixed projects" }
  ];
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid sm:grid-cols-3 gap-4">
        {items.map((i, idx)=>(
          <div key={idx} className="border border-gray-200 rounded-2xl p-5 flex items-start gap-3">
            <div className="h-10 w-10 rounded-xl bg-background flex items-center justify-center">
              <FontAwesomeIcon icon={i.icon} />
            </div>
            <div>
              <p className="font-semibold text-text-primary">{i.title}</p>
              <p className="text-sm text-text-secondary">{i.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
