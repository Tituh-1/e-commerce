import ThemeButton from "../components/theme-button"
import '../App.css'
import NavigateButton from "../components/navigateButton"
import { useState } from "react"

export default function Inicio() {
  const [dark, setDark] = useState(false);
  const tema = dark ? 'temaClaro' : 'temaEscuro';

  return (
    <section id={tema}>
      <ThemeButton dark={dark} onToggle={() => setDark(!dark)} />
    </section>
  )
}