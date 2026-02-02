import { useEffect, useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import RegionFilter from "./components/RegionFilter";
import CountriesList from "./components/CountriesList";
import SortSelect from "./components/SortSelect";
import "./App.css";

function App() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [region, setRegion] = useState("all");
  const [sort, setSort] = useState("none");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /* ---------------- Debounce Search ---------------- */
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  /* ---------------- Fetch Countries ---------------- */
  const fetchCountries = async () => {
    setLoading(true);
    setError(null);

    let url = "https://restcountries.com/v3.1/all";

    if (debouncedSearch.length >= 2) {
      url = `https://restcountries.com/v3.1/name/${debouncedSearch}`;
    } else if (region !== "all") {
      url = `https://restcountries.com/v3.1/region/${region}`;
    }

    try {
      const res = await fetch(
        `${url}?fields=name,flags,region,population,cca3`
      );

      if (!res.ok) {
        throw new Error("Failed to load countries");
      }

      const data = await res.json();
      setCountries(data);
    } catch (err) {
      setCountries([]);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCountries();
  }, [debouncedSearch, region]);

  /* ---------------- Sort Logic ---------------- */
  const sortedCountries = [...countries].sort((a, b) => {
    if (sort === "population-desc") {
      return (b.population || 0) - (a.population || 0);
    }
    if (sort === "population-asc") {
      return (a.population || 0) - (b.population || 0);
    }
    return 0;
  });

  /* ---------------- Render ---------------- */
  return (
    <div className="app">
      <Header />

      <div className="controls">
        <SearchBar search={search} setSearch={setSearch} />
        <RegionFilter region={region} setRegion={setRegion} />
        <SortSelect sort={sort} setSort={setSort} />
      </div>

      {loading && <p className="status">Loading countries...</p>}

      {error && (
        <div className="status">
          <p>Error: {error}</p>
          <button className="retry-btn" onClick={fetchCountries}>
            Retry
          </button>
        </div>
      )}

      {!loading && !error && (
        <CountriesList countries={sortedCountries} />
      )}
    </div>
  );
}

export default App;