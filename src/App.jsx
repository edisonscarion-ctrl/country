
import './App.css'
import { useState, useEffect } from 'react'

function App() {
  const [data, setData] = useState(null)
  const [load, setLoad] = useState(true)
  const [error, setError] = useState(null)
   const [change,setChange]=useState(false)
   
   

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
// const [search,setSearch]=useState(countries);
 function find(e){
   setSearch(search.filter((value)=>value.name.includes(e.target.value)))
 }

return (
  <div className="all">
    <div className="top1" id={change ? "dark" : "top"}>
      <h1 className="color">Where in the world?</h1>
      <div className="mode" onClick={() => setChange(!change)}>
        <p>{change ? "Dark Mode" : "Light Mode"}</p>
      </div>
    </div>
    <div className="search">
      <input type="text" 
      placeholder='Search for a country'
      onChange={find}
      />
    </div>
 <div className="country">
  {countries.map((value)=>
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


