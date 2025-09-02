import { useState, useEffect } from "react"



function useKeyPress(tasto) {
    const [isPressed, setIsPressed] = useState(false)

    const downHandler = (e) => {
        if (e.key === tasto) {
            setIsPressed(true)
        }
    }

    const upHandler = (e) => {
        if (e.key === tasto) {
            setIsPressed(false)
        }
    }

    useEffect(() => {
        window.addEventListener("keydown", downHandler);
        window.addEventListener("keyup", upHandler)

        return () => {
            window.removeEventListener("keydown", downHandler);
            window.removeEventListener("keyup", upHandler)
        }
    }, [tasto])

    return isPressed
}

export default useKeyPress