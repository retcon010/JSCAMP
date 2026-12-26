import { useState } from 'react'

// Sincroniza el estado de React con la clase CSS global del modo oscuro.
function useTheme() {
  const [isDark, setIsDark] = useState(() => document.body.classList.contains('dark-mode'))

  function toggleTheme() {
    setIsDark(current => {
      document.body.classList.toggle('dark-mode', !current)
      return !current
    })
  }

  return { isDark, toggleTheme }
}

export default useTheme
