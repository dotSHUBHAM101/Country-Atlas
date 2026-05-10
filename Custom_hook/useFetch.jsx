import { useState, useEffect } from 'react';

function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    
    let active = true;  

    fetch(url)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Sorry, failed to fetch data");
        }
        return response.json();
      })
      .then((result) => {
        
        if (active) {
          setData(result);
          setLoading(false);
        } else {
          console.log("Ignored stale data from an old request");
        }
      })
      .catch((err) => {
        
        if (active) {
          setError(err.message);
          setLoading(false);
        }
      });

    
    return () => {
      active = false; 
    };
  }, [url]);

  return { data, loading, error };
}

export default useFetch;