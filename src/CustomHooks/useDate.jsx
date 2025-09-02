import { useEffect, useState } from "react"

// 🏆 Snack 2: useDate() – Ottenere la Data Attuale
// Creare un custom hook che restituisca la data e l'ora correnti, aggiornandosi automaticamente ogni secondo.

// Cosa deve fare?

// Restituisce un oggetto con data e ora formattata.
// Si aggiorna automaticamente ogni secondo.
// Usa useEffect() per gestire l’aggiornamento.

function useDate() {
    const [currentDate, setCurrentDate] = useState("")

  

    useEffect(() => {
        const updateDate = () =>{
            
            const date = new Date()
            const ora = date.getHours()
            const minuto = date.getMinutes()
            const secondo = date.getSeconds()

            setCurrentDate(`${ora}:${minuto}:${parseInt(secondo)}`)
        }

       const interval = setInterval(updateDate, 1000);

        return () => clearInterval(interval)

    }, [])

    return currentDate
}

export default useDate