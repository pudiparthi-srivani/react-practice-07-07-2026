import "./App.css";

function EnterpriseCard() {
  return (
    <>
      
      <div className="row g-4">
        <div className="col-lg-4">
          <div className="card pricing-card h-100 border-0">

            <div className="card-body d-flex flex-column">

              <h6 className="plan-label">
                Starter
              </h6>

              <div className="price mb-3">
                <span className="currency">$</span>
                <span className="amount">20</span>
                <span className="per">/ mo</span>
              </div>

              <p className="desc">
                For individuals and small teams getting started with structured workflows.
              </p>

              <hr />

              <ul className="features list-unstyled text-start">
                <li><span className="tick">✓</span> Up to 5 team members</li>
                <li><span className="tick">✓</span> 10 active dashboards</li>
                <li><span className="tick">✓</span> Basic automations (50/mo)</li>
                <li><span className="tick">✓</span> 7-day data history</li>
                <li><span className="tick">✓</span> Email support</li>
              </ul>

              <button className="btn btn-outline-dark mt-auto">
                Start Free Trial
              </button>

            </div>

          </div>
        </div>
      </div>
    </>
  );
}

export default EnterpriseCard;