import { useState } from 'react'
import laRepublica from './assets/la-republica.jpg'
import './App.css'
import Submit from './components/Submit';
import MyTasks from './components/MyTasks';
import { barcelonaTask } from './helpers/funciones';
import type { spainObj } from './helpers/types';
import CoinGeckoFetch from './components/CoinGeckoFetch';

function App() {
   // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [tasks, setTasks] = useState<spainObj>(barcelonaTask);
  const [count, setCount] = useState(0) ; 
  const [coinInput, setCoinInput] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

 
  function addTask(text: string) {
    setTasks((previous: spainObj) => ({
      ...previous,
      beforeGo: [...(previous.beforeGo ?? []), text],
    }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const coinGeckoInput = formData.get('CoinInput') as string | null;
    if (!coinGeckoInput?.trim()) return;
    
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
          price: coinGeckoInput.usd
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

  return (
    <main className="mission-layout mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 py-8 sm:px-8 sm:py-12">
      <section id="center" className="flex flex-col items-stretch gap-6 rounded-2xl border border-[var(--border)] p-5 sm:p-8">
        <div 
        className="hero flex flex-col items-center gap-4 text-center">
          <img src={laRepublica} className="framework" alt="La Republica logo" />
          <h1>Espana Mission</h1>
        </div>
        <div
        className="block">
          
          <div>
            <CoinGeckoFetch
            inputCoin={coinInput} 
            coinName={coinInput?.charAt(0).toUpperCase() + coinInput?.slice(1)} />
          </div>
        </div>
         <div>
          <form className="flex w-full flex-col gap-3 text-left" onSubmit={handleSubmit}>
          <label className="text-center text-yellow-400" htmlFor="CoinInput">Insert the Coin u want the price</label>
          <input 
          className="border-2 border-gray-700 focus:border-pink-600"
          type="text" id="CoinInput" name="CoinInput" required />
          <button 
          className="border-2 border-gray-700 focus:border-pink-600"
          type="submit">Submit</button>
        </form>
        {submitError && <p role="alert" className="mt-3 text-red-500">{submitError}</p>}
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>
      <section 
      id="FormSubmit" className="rounded-2xl border border-[var(--border)] p-5 text-left sm:p-8">
          <Submit onAddTask={addTask}/>
      </section>
     { // tasks={tasks} este props es para pasarle el objeto barcelonaTask a MyTasks, que es un componente que recibe un objeto de tipo spainObj y lo renderiza en una lista.
      // en este caso, el objeto barcelonaTask es un objeto que contiene tres propiedades: beforeGo, arriving y alicante, que son arrays de strings. 
      // MyTasks recibe este objeto y lo renderiza en una lista de tareas.
      }
      <section className="task-panel rounded-2xl border border-[var(--border)] p-5 text-left sm:p-8" aria-label="My tasks">
      <MyTasks 
      tasks={tasks}
       />
      </section>
    </main>
  )
}

export default App
