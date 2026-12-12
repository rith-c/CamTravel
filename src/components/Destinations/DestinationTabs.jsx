import { useNavigate, useParams } from "react-router-dom";
import destinations from "../../data/destinations.js"; // NEW: Import destination data
import DestinationCard from "./DestinationCard.jsx"; // NEW: Reuse destination card
import "./DestinationTabs.css";

const tabs = [
  { id: "culture", label: "Culture" },
  { id: "nature", label: "Nature" },
  { id: "recreation", label: "Recreation" },
];

function DestinationTabs() {
  const { category } = useParams();
  const navigate = useNavigate();

  // Check whether the URL category exists
  const activeTab = tabs.some((tab) => tab.id === category)
    ? category
    : "culture";

  // NEW: Filter destinations using the category property
  const filteredDestinations = destinations.filter(
    (place) => place.category === activeTab,
  );

  return (
    <section className="destination-explorer" id="destination-explorer">
      {/* Category tabs */}
      <div
        className="destination-tabs"
        role="tablist"
        aria-label="Destination categories"
      >
        {tabs.map((tab) => (
          <button
            className={`destination-tab ${
              activeTab === tab.id ? "is-active" : ""
            }`}
            id={`tab-${tab.id}`}
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls="destination-panel"
            onClick={() => navigate(`/destinations/${tab.id}`)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Destination content */}
      <div
        className="destination-tab-panel"
        id="destination-panel"
        role="tabpanel"
        aria-labelledby={`tab-${activeTab}`}
      >
        <div className="destination-grid">
          {filteredDestinations.length > 0 ? (
            filteredDestinations.map((place) => (
              <DestinationCard key={place.id} destination={place} />
            ))
          ) : (
            <p>No destinations found in this category.</p>
          )}
        </div>
      </div>
    </section>
  );
}

export default DestinationTabs;
