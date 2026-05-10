import React, { useEffect, useState } from 'react'
import './App.css'
import useFetch from '../Custom_hook/useFetch';

function App() {
  
  const [name, setName] = useState('India');
  const [query, setQuery] = useState('India');
  
  // Theme States
  const [status, setStatus] = useState('white');
  const [btntext, setBtntext] = useState('🌙 Dark');
  const [text_color, setText_color] = useState('black');

  // Autocomplete States
  const [allCountryNames, setAllCountryNames] = useState([]); // Stores all 250+ names
  const [suggestions, setSuggestions] = useState([]); // Stores filtered matches

  const url = `https://restcountries.com/v3.1/name/${name}?fullText=true`
  const { data, loading, error } = useFetch(url)

  // PHASE 1: Fetch all names once for the "search index"
  useEffect(() => {
    fetch('https://restcountries.com/v3.1/all?fields=name')
      .then(res => res.json())
      .then(result => {
        const names = result.map(c => c.name.common).sort();
        setAllCountryNames(names);
      })
      .catch(err => console.error("Names fetch failed", err));
  }, []);

  // PHASE 2: Filtering logic as you type
  const handleInput = (e) => {
    const val = e.target.value;
    setQuery(val);

    if (val.length > 0) {
      const filtered = allCountryNames.filter(n => 
        n.toLowerCase().startsWith(val.toLowerCase())
      ).slice(0, 5); // Show only top 5 matches
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  };

  const country_currency = data?.[0]?.currencies 
    ? Object.values(data[0].currencies).map((curr) => curr.name).join(", ") 
    : "Loading...";

  return (
    <div className='container'>
      <div className='box' style={{ backgroundColor: status }}>
        <h3 style={{ color: text_color }}>COUNTRY ATLAS</h3>

        <div className="search_bar_container">
          <div className="search_bar">
            <input 
              placeholder='Search' 
              value={query} 
              onChange={handleInput} 
            />
            <button className='GET_RESULT' onClick={() => {
              setName(query);
              setSuggestions([]); // Close suggestions on search
            }}>Get</button>

            <button className='toggle_button' onClick={() => {
              status === 'white' ? setStatus('black') : setStatus('white')
              btntext === '🌙 Dark' ? setBtntext('☀️ Light') : setBtntext('🌙 Dark')
              text_color === 'black' ? setText_color('white') : setText_color('black')
            }} style={{ backgroundColor: text_color, color: status }}>{btntext}</button>
          </div>

          {/* AUTOCOMPLETE DROPDOWN */}
          {suggestions.length > 0 && (
            <ul className="suggestions_list">
              {suggestions.map((s) => (
                <li key={s} onClick={() => {
                  setQuery(s);
                  setName(s); // Triggers fetch immediately on click
                  setSuggestions([]);
                }}>
                  {s}
                </li>
              ))}
            </ul>
          )}
        </div>

        {loading && <p style={{ color: text_color }}>Loading..</p>}
        {error && <p style={{ color: 'red' }}>Error: {error}</p>}

        {data && data.length > 0 && (
          <div className='content'>
            <div className='name_capital'>
              <h2 style={{ color: text_color }}>{data[0].name.common}</h2>
              <h3 style={{ color: text_color }}>Capital : {data[0].capital?.[0]}</h3>
            </div>

            <div className='flag'>
              <img src={data[0].flags.png} alt="flag" style={{ width: '200px' }} />
            </div>

            <div className='more_details'>
              <div className="info-row">
                <span className="label">Population:</span>
                <span className="value" style={{ color: text_color }}>{data[0].population.toLocaleString()}</span>
              </div>
              <div className="info-row">
                <span className="label">Currency:</span>
                <span className="value" style={{ color: text_color }}>{country_currency}</span>
              </div>
              <div className="info-row">
                <span className="label">Languages:</span>
                <span className="value" style={{ color: text_color }}>{Object.values(data[0].languages).join(", ")}</span>
              </div>
              <div className="info-row">
                <span className="label">Borders:</span>
                <span className="value" style={{ color: text_color }}>{data[0].borders ? data[0].borders.join(", ") : "None"}</span>
              </div>
            </div>

            <div className="know_more">
              <button onClick={() => {
                window.open(`https://en.wikipedia.org/wiki/${data[0].name.common}`, "_blank");
              }}>KNOW MORE ABOUT {data[0].name.common}</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App;