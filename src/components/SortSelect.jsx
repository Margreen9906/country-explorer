const SortSelect = ({ sort, setSort }) => {
  return (
    <select
      value={sort}
      onChange={(e) => setSort(e.target.value)}
      className="sort-select"
    >
      <option value="none">Sort by</option>
      <option value="population-desc">
        Population (High → Low)
      </option>
    </select>
  );
};

export default SortSelect;