import {handleSubmit,addTask} from "../helpers/funciones";
import type { CoinPrices } from '../../types/coinGeckoTypes';
import MyTasks from '.././components/MyTasks';
import Submit from '.././components/Submit';
import type { spainObj } from "../helpers/types";

function HomePage({setCoinInput, setSubmitError, submitError , setCount, count , tasks,setTasks}:{
  setCoinInput: React.Dispatch<React.SetStateAction<keyof CoinPrices | null>>,
  setSubmitError: React.Dispatch<React.SetStateAction<string | null>>,
  submitError: string | null
  setCount: React.Dispatch<React.SetStateAction<number>>,
  count: number
  tasks: spainObj,
  setTasks: React.Dispatch<React.SetStateAction<spainObj>>
}) {
     

  return (
    <>
       <div>
          <form className="flex w-full flex-col gap-3 text-left" onSubmit={(e) => handleSubmit({ e, setCoinInput, setSubmitError })}>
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

         <div 
      id="FormSubmit" className="rounded-2xl border border-[var(--border)] p-5 text-left sm:p-8">
           <Submit onAddTask={(text) => addTask({ text, setTasks })} />
      </div>
     { 
     // tasks={tasks} este props es para pasarle el objeto barcelonaTask a MyTasks, que es un componente que recibe un objeto de tipo spainObj y lo renderiza en una lista.
      // en este caso, el objeto barcelonaTask es un objeto que contiene tres propiedades: beforeGo, arriving y alicante, que son arrays de strings. 
      // MyTasks recibe este objeto y lo renderiza en una lista de tareas.
      }
      <section className="task-panel rounded-2xl border border-[var(--border)] p-5 text-left sm:p-8" aria-label="My tasks">
      <MyTasks 
      tasks={tasks}
       />
      </section>
    </>
  )
}

export default HomePage