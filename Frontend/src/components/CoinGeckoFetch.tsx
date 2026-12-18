import { useEffect, useState } from "react";
import type { CoinPrices } from "../../types/coinGeckoTypes";
const apiUrl = import.meta.env.VITE_COINGECKO_BTC_API_URL;

function CoinGeckoFetch({
    inputCoin='bitcoin' ,
    coinName
}:{
         inputCoin?:keyof CoinPrices ,
        // inputCoin:string,
        coinName: string
    }) {
  
const [coins,setCoins]      = useState<CoinPrices|null>(null); 
const [loading, setLoading] = useState(true);
const [error, setError]     = useState<string | null>(null);

   useEffect(() => {
    const fetchData = async () => {

    try{

        const response = await fetch(`${apiUrl}${inputCoin}&vs_currencies=usd`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data:CoinPrices = await response.json();
        console.log(data);
        setCoins(data);
    }catch(err){
        setError(err instanceof Error ? err.message : "Unknown error");
    }
    finally{
        setLoading(false);
        console.log("Fetch completed");
    }

   }

   fetchData()

   }, [inputCoin]);

  if (loading) {
    return <div>Loading...</div>;
  }
  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div>
    <pre>
        {coinName} Price: ${JSON.stringify(coins?.[inputCoin]?.usd, null, 2)}
    </pre>
</div>
  )
}

export default CoinGeckoFetch