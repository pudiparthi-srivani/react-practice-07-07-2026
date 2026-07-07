import "./App.css";

function StarterCard() {
  return (
    <div className="col-lg-4">

      <div className="card pricing-card h-100 border-0">

        <div className="card-body d-flex flex-column">

          <h6 className="plan-label">
            Enterprise
          </h6>

          <div className="price mb-3">
            <span className="currency">$</span>
            <span className="amount">150</span>
            <span className="per">/ mo</span>
          </div>
          <p className="desc">
                            For large organizations with custom requirements and compliance needs.
                        </p>

                        <hr />

                        <ul className="features list-unstyled text-start">
                            <li><span className="tick">✓</span> Unlimited members</li>
                            <li><span className="tick">✓</span> Custom integrations & API</li>
                            <li><span className="tick">✓</span> SSO & permissions</li>
                            <li><span className="tick">✓</span> Unlimited data history</li>
                            <li><span className="tick">✓</span> Dedicated success manager</li>
                            <li><span className="tick">✓</span> SOC 2 compliance reports</li>
                        </ul>

                        <button className="btn btn-outline-dark mt-auto">
                            Contact Sales
                        </button>

                    </div>
                </div>

        </div>
  );
}

export default StarterCard;