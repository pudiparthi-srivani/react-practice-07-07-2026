import "./App.css";
import Pricing from "./Pricing";
import ProfessionalCard from "./ProfessionalCard";
import StarterCard from "./StarterCard";
import EnterpriseCard from "./EnterpriseCard";

function App() {
  return (
    <section className="pricing-section py-5">

      <div className="container">

        <Pricing />

        <div className="row g-4">
          <ProfessionalCard />
          <StarterCard />
          <EnterpriseCard />
        </div>

      </div>

    </section>
  );
}

export default App;