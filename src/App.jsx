import { useState, useEffect } from 'react'
import './App.css'
import axios from 'axios'

function App() {
 const [data, setData] = useState(0)

 const url = 'https://retoolapi.dev/WCTMk4/data'

 useEffect(() => {
    getData()
  }, [])
  const getData = async () => {
    try {
      const response = await axios.get(url)
      console.log(response.data)
      setData(response.data)
    } catch (error) {
      console.error('Hiba az adat lekérdezésekor:', error)
    }
  }
  const postData = async () => {
    try {
      const newData = { name: 'Új adat', value: 42 }
      const response = await axios.post(url, newData)
      console.log('Adat létrehozva:', response.data)
      getData() // Frissítjük az adatokat a létrehozás után
    } catch (error) {
      console.error('Hiba az adat létrehozásakor:', error)
    }
  }
  const updateData = async (id) => {
    try {
      const updatedData = { name: 'Frissített adat', value: 84 }
      const response = await axios.put(`${url}/${id}`, updatedData)
      console.log('Adat frissítve:', response.data)
      getData() // Frissítjük az adatokat a frissítés után
    } catch (error) {
      console.error('Hiba az adat frissítésekor:', error)
    }
  }
  const deleteData = async (id) => {
    try {
      const response = await axios.delete(`${url}/${id}`)
      console.log('Adat törölve:', response.data)
      getData() // Frissítjük az adatokat a törlés után
    } catch (error) {
      console.error('Hiba az adat törlésekor:', error)
    }
  }

  return (
    <>
      <h1>React gyakorló</h1>
      <button onClick={getData}>Adat lekérdezése</button>
      <button onClick={postData}>Adat létrhozása</button>
      <button onClick={()=>updateData(10)}>Adat frissítése</button>
      <button onClick={()=>deleteData(57)}>Adat tőrlése</button>
    </>
  )
}

export default App
