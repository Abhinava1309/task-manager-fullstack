const tabs = ["all", "pending", "in-progress", "completed"];

function StatusTabs({ filter, setFilter }) {
  return (
    <div className="tabs">
      {tabs.map(tab => (
        <button
          key={tab}
          className={filter === tab ? "active" : ""}
          onClick={() => setFilter(tab)}
        >
          {tab.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export default StatusTabs;
