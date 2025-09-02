// 🏆 Snack 3: useCustomPointer() – Cambia il Cursore del Mouse
// Creare un custom hook che sostituisca il cursore del mouse con un componente personalizzato.

// Cosa deve fare?

// Prende in input una stringa o un JSX component (es. un’emoji, un'icona, un'animazione).
// Posiziona il componente al posto del puntatore del mouse.
// Il componente segue i movimenti del mouse.

function useCustomPointer(stringa) {

    return  {
        cursor: `${stringa}`,
        height: "200px",
        width: "100%",
        border: "1px solid black",
    }

}

export default useCustomPointer