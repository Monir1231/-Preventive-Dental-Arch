import { Link } from "react-router";
import PageHero from "../../components/common/PageHero.jsx";
import Doctor from "../../components/common/Doctor.jsx";
import { doctor } from "../../constants/site.js";
import { ArrowRight } from "../../assets/icons/icons.jsx";
export default function Doctors() {
  return (
    <>
      
      <Doctor />
      <div className="pb-16 text-center">
        <Link to={`/doctors/${doctor.id}`} className="btn-primary">
          View Doctor Profile <ArrowRight size={15} />
        </Link>
      </div>
    </>
  );
}
