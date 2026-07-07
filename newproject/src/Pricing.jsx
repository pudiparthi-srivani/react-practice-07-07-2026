import "./App.css";

function Pricing() {
  return (
    <div className="text-center">
      <div className="buttonn d-inline-block mb-3">
        ● PRICING
      </div>

      <h1 className="pricing-title">
        Simple, <span className="trans">transparent</span> pricing
      </h1>

      <p className="subtitle mb-4">
        No hidden fees. No surprise overages. Cancel anytime.
      </p>

      <div className="d-flex justify-content-center align-items-center gap-3 mb-5 flex-wrap">
        <span className="mon">Monthly</span>

        <div className="form-check form-switch">
          <input
            className="form-check-input"
            type="checkbox"
            defaultChecked
          />
        </div>

        <span className="anu">Annual</span>

        <span className="save-badge">
          Save 35%
        </span>
      </div>
    </div>
  );
}

export default Pricing;

