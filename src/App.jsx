import axios from 'axios'
import './App.css'
import Graph from './Components/Graph/Graph'
import { Suspense } from 'react'



const scorePromise = axios.get('score.json')

function App() {
  

  return (
    <>


    <Suspense>
        <Graph scorePromise={scorePromise}></Graph>
    </Suspense>
      
    </>
  )
}

export default App
