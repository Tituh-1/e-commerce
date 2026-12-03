import ThemeButton from "../components/theme-button"
import '../App.css'
import NavigateButton from "../components/navigateButton"
import { useState } from "react"
import CadastroProduto from "../components/cadastroProduto";

//PAGINA TEMPORARIAAAAAAAAA (ou não sei lá)

export default function Admin() {
  const [dark, setDark] = useState(false);
  const tema = dark ? 'temaClaro' : 'temaEscuro';

  return (
    <section id={tema}>
      <ThemeButton dark={dark} onToggle={() => setDark(!dark)} />
        <NavigateButton path="/" nome="Voltar"/>
        <CadastroProduto />
        
    </section>
  )
}