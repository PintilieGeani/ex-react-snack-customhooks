import useSwitch from "./CustomHooks/useSwitch.jsx"
import useDate from "./CustomHooks/useDate.jsx"
import useCustomPointer from "./CustomHooks/useCustomPointer.jsx"
import useKeyPress from "./CustomHooks/useKeyPress.jsx"

function App() {

  // Primo snack
  const { toggle, isOn } = useSwitch()
  const currentDate = useDate()
  const customPointer = useCustomPointer("crosshair")
  const isPressed = useKeyPress("Enter");

  return (
    <>
      {/* Primo Snack */}
      <div>
        <h2>Il valore è : {isOn ? "On" : "Off"}</h2>
        <button onClick={toggle}>Cambia stato</button>
      </div>
      <hr />

      {/* Secondo Snack */}
      <div>
        <h1>Data e ora attuali:</h1>
        <p>{currentDate.toLocaleString()}</p>
      </div>
      <hr />

      {/* Terzo Snack */}
      <div>
        <h1>Sposta il mouse per vedere il cursore personalizzato!</h1>
        <div style={customPointer}>

        </div>
      </div>
      <hr />

      {/* Snack Bonus */}
      <div>
      <h1>Tieni premuto "Enter" per testare il custom hook</h1>
      <p>{isPressed ? "Enter premuto! ✅" : "Aspettando input... ⌨️"}</p>
    </div>


    </>
  )
}

export default App
