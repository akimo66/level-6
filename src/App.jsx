import { useState } from 'react'
import './App.css'

function App() {
  const [city, setCity] = useState('')
  const [weather, setWeather] = useState(null)

  const fetchWeather = async () => {
    const res = await fetch('/weather.json' //Tokyoと入力
    )
    const data =await res.json()
    setWeather(data)
  }




  return (
    <>
      <input type="text" value={city} onChange={(e) => setCity(e.target.value)} />
      <button onClick={fetchWeather}>検索</button>
      {weather && (
        <div>
          <h2>{weather.name}</h2>
          <p>{weather.main.temp}℃</p>
          <p>{weather.weather[0].description}</p>
        </div>
      )}


    </>
  )
}

export default App
