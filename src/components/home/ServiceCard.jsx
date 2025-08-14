import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBriefcase, faStar } from "@fortawesome/free-solid-svg-icons";
import Button from "../ui/Button";

export default function ServiceCard({ title, subtitle, rating, jobs, cta }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl bg-background flex items-center justify-center">
          <FontAwesomeIcon icon={faBriefcase} />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
          <p className="text-sm text-text-secondary">{subtitle}</p>
        </div>
      </div>
      <div className="mt-4 flex items-center gap-4 text-sm text-text-secondary">
        <span className="flex items-center gap-1"><FontAwesomeIcon icon={faStar} /> {rating}</span>
        <span>{jobs} jobs</span>
      </div>
      <Button variant="primary" text={cta} className="mt-6 w-full" />
    </div>
  );
}
