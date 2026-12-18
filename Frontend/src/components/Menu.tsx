import { Link, Route, Routes } from 'react-router-dom'
import HomePage from '../pages/HomePage';
import type { CoinPrices } from '../../types/coinGeckoTypes';
import type { spainObj } from '../helpers/types';
import Meta from '../pages/Meta';

function Menu({setCoinInput, setSubmitError, submitError, setCount, count, tasks, setTasks}:{
  setCoinInput: React.Dispatch<React.SetStateAction<keyof CoinPrices | null>>,
  setSubmitError: React.Dispatch<React.SetStateAction<string | null>>,
  submitError: string | null,
  setCount: React.Dispatch<React.SetStateAction<number>>,
  count: number,
  tasks: spainObj
  setTasks: React.Dispatch<React.SetStateAction<spainObj>>
}) {
  return (
    <>
     <nav>
      <Link to="/">Inicio</Link>
      {' | '}
      <Link to="/meta">Meta Graph</Link>
    </nav>

    <Routes>
      <Route path="/" element={
        <HomePage 
        setCoinInput={setCoinInput} 
        setSubmitError={setSubmitError}
        submitError={submitError}
        setCount={setCount}
        count={count}
        tasks={tasks}
        setTasks={setTasks}
      />} />
      <Route 
      path="/meta" element={<Meta />} />
    </Routes>
    </>
  )
}

export default Menu