import { useState} from 'react'
import './app.css'
function App() {
  const[ville,setVille]=useState('')
  const [meteo,setMeteo]=useState(null)
  const getMeteo= async()=>{
    const response= await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${ville}&appid=e9a68296e0948c493ed9dc3c3bee013b&units=metric&lang=fr`)
    const donnees= await response.json()
    setMeteo(donnees)
    console.log(donnees)
  }
  return(
    <div className='conteneur'>
      <input className='champdesaisi'
      value={ville}
        onChange={(e) => setVille(e.target.value)}
        placeholder='entre une vile'
      />
      <button onClick={getMeteo} className='recherche'>Rechercher</button>

 {meteo && (

    <div className='resulta'>
        <h2>{meteo.name}</h2>
        <p>{Math.round(meteo.main.temp)}°C</p>
        <p>{meteo.weather[0].description}</p>
    </div>
)}
</div>
  )
 


}
export default App