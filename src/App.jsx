
import './App.css'
import { useState, useEffect } from 'react'
import search from './search.svg'

function App() {
  const [data, setData] = useState(null)
  const [load, setLoad] = useState(true)
  const [error, setError] = useState(null)
   const [change,setChange]=useState(false)
  const [query,setQuery]=useState(" ");
   

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('./data.json')
        if (!res.ok) {
          throw new Error('Network response was not ok')
        }
        const jsonData = await res.json()
        setData(jsonData)
      } catch (err) {
        setError(err)
      } finally {
        setLoad(false)
      }
    }
    console.log(data)
    fetchData()
  }, [])

  if (load) {
    return <p>loading....</p>
  }
  if (error) {
    return <p>{error.message}</p>
  }
 console.log(data)
 const countries = Array.isArray(data) ? data : []

 const nation=countries.filter((value)=>
  value.name.toLowerCase().includes(query.toLowerCase())
)


return (
  <div className="all" theme={change ? "dark" : "top"}>
    <div className="top1" >
      <h1 className="color">Where in the world?</h1>
      <div className="mode" onClick={() => setChange(!change)}>
        <p>{change ? "LIght Mode" : "Dark Mode"}</p>
      </div>
    </div>
    <div className="search">
      <img src={search} alt="Q" />
      <input type="text" 
      placeholder='Search for a country'
      onChange={(e)=>setQuery(e.target.value)}
      />
    </div>
 <div className="country">
  {nation.map((value)=>
  <div className="nation">
    <div className="image">
      <img src={value.flag} alt="" />
    </div>
     <div className="data">
      <h2> {value.name}</h2>
   <p>Population: {value.population} </p>
   <p>Region:{ value.region} </p>
   <p>Capital:{value.capital} </p>
     </div>
  </div>
  )}
 </div>
  </div>
)
}

export default App


