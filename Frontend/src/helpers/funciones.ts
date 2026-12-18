import type { FormEvent } from "react";
import type { spainObj } from "./types";
import type { CoinPrices } from "../../types/coinGeckoTypes";
export const barcelonaTask:spainObj = {
    beforeGo:[
        'arreglar CV',
        'buscar alojamiento en barcelona '
    ],
    arriving:[
        'australian embassy',
        'airbnb barcelona'
        ],
        alicante:[
            "find room"
        ]
}

export   function addTask({ text, setTasks }: { text: string; setTasks: React.Dispatch<React.SetStateAction<spainObj>> }) {
    setTasks((previous: spainObj) => ({
      ...previous,
      beforeGo: [...(previous.beforeGo ?? []), text],
    }));
  }

  export async function handleSubmit({ e, setCoinInput, setSubmitError }: { e: FormEvent<HTMLFormElement>; setCoinInput: React.Dispatch<React.SetStateAction<keyof CoinPrices | null>>; setSubmitError: React.Dispatch<React.SetStateAction<string | null>> }) {
    
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const formCoin = formData.get('CoinInput');
    if (typeof formCoin !== 'string' || !formCoin.trim()) return;

    const supportedCoins: (keyof CoinPrices)[] = ['bitcoin', 'ethereum', 'solana'];
    const coinGeckoInput = supportedCoins.find(
      (coin) => coin === formCoin.trim().toLowerCase(),
    );
    if (!coinGeckoInput) {
      setSubmitError('Escribe bitcoin, ethereum o solana.');
      return;
    }
    
    setSubmitError(null);
    setCoinInput(coinGeckoInput);
    try{
      const response = await fetch('http://localhost:3000/api/cryptoPrice', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          coin: coinGeckoInput,
         }), 
      })
      if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
      }
      console.log('Form submitted successfully');
    }catch(err){
      setSubmitError(err instanceof Error ? err.message : "Error al enviar la moneda");
    }

  }