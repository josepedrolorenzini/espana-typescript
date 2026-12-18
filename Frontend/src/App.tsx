/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState, type FormEvent } from 'react'
import laRepublica from './assets/la-republica.jpg'
import './App.css'
import { barcelonaTask } from './helpers/funciones';
import type { spainObj } from './helpers/types';
import CoinGeckoFetch from './components/CoinGeckoFetch';
import type { CoinPrices } from '../types/coinGeckoTypes';
import Menu from './components/Menu';

function App() {
   // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [tasks, setTasks] = useState<spainObj>(barcelonaTask);
  const [count, setCount] = useState(0) ; 
  const [coinInput, setCoinInput] = useState<keyof CoinPrices | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

 




  return (
    <main className="mission-layout mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 py-8 sm:px-8 sm:py-12">
      <section id="center" className="flex flex-col items-stretch gap-6 rounded-2xl border border-[#16171d] p-5 sm:p-8">
        <div 
        className="hero flex flex-col items-center gap-4 text-center">
          <img src={laRepublica} className="framework" alt="La Republica logo" />
          <h1>Espana Mission</h1>
          <div
        className="block">
          
          <div>
            <CoinGeckoFetch
            inputCoin={coinInput ?? 'bitcoin'}
            coinName={(coinInput ?? 'bitcoin').charAt(0).toUpperCase() + (coinInput ?? 'bitcoin').slice(1)}
             />
          </div>
        </div>
          <Menu 
          setCoinInput={setCoinInput}
          setSubmitError={setSubmitError}
          submitError={submitError}
          setCount={setCount}
          count={count}
          tasks={tasks}
          setTasks={setTasks}
        />
        </div>
        
      
       
      </section>
     
    </main>
  )
}

export default App
