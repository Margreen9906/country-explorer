import CountryCard from "./CountryCard"

const CountriesList = ({ countries = [] }) => {
    if (countries.length === 0) {
        return <p className="status">No results found.</p>
    }
    return ( 
        <div className="countries-grid">
            {countries.map((country) => (
                <CountryCard key={country.cca3} country={country} />
            ))}
        </div>

     );
}
 
export default CountriesList;