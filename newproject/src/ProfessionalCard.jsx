import "./App.css";
function ProfessionalCard() {
  return (
    <div className="col-lg-4">
      <div className="card pricing-card featured h-100 border-0">

        <div className="card-body d-flex flex-column">

          <span className="popular-tag">
            MOST POPULAR
          </span>

          <h6 className="plan-label mt-3">
            PROFESSIONAL
          </h6>

          <div className="price mb-3">
            <span className="currency">$</span>
            <span className="amount">60</span>
            <span className="per">/ mo</span>
          </div>

          <p className="desc">
            For growing teams that need powerful automation and advanced reporting.
          </p>

          <hr />

          <ul className="features list-unstyled text-start">
            <li><span className="tick2">✓</span> Up to 25 team members</li>
            <li><span className="tick2">✓</span> Unlimited dashboards</li>
            <li><span className="tick2">✓</span> Advanced automations</li>
            <li><span className="tick2">✓</span> 90-day data history</li>
            <li><span className="tick2">✓</span> Priority chat support</li>
            <li><span className="tick2">✓</span> Mobile app access</li>
          </ul>

          <button className="btn btn-dark mt-auto bbb">
            Start Free Trial
          </button>

        </div>
      </div>
    </div>
  );
}

export default ProfessionalCard;
