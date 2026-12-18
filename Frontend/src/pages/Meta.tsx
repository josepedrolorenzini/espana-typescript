import React, { useState } from 'react';
import type { MetaGraph } from '../../types/metaGraph';

function Meta() {
    const [data, setData] = useState<MetaGraph | null>(null);
    const [displayData, setDisplayData] = useState(false);

    function handleClick(e: React.MouseEvent<HTMLButtonElement>) {
        console.log(e);
        const fetchData = async () => {

            const response = await fetch('http://localhost:3000/api/meta');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            setData(data);
            setDisplayData(true);
            console.log(data);
        };

        fetchData().catch(console.error);
    }
  return (
    <>
    <div>Meta Graph</div>
    <button 
    onClick={handleClick}
    >click me
    </button>
    {displayData && data && (
      <div>
        <h2>{data.name}</h2>
        <p>{data.email}</p>
        <p>{data.about}</p>
      </div>
    )}
    </>
  )
}

export default Meta