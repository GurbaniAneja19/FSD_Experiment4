const FilterBar = ({ search, setSearch }) => {
  return (
    <div className="filter">
      <input
        type="text"
        placeholder="Search projects..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
};

export default FilterBar;