import { useState } from 'react';

function UsuarioLogin() {

  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');

  function entrar(e) {
    e.preventDefault();

    const dadosLogin = {
      usuario,
      senha
    };

    console.log(dadosLogin);

        alert('Login realizado com sucesso!');
  }

  return (
    <form onSubmit={entrar}>

      <input
        type="text"
        placeholder="Digite seu usuário"
        value={usuario}
        onChange={(e) => setUsuario(e.target.value)}
        required 
      />

      <input
        type="password"
        placeholder="Digite sua senha"
        value={senha}
        onChange={(e) => setSenha(e.target.value)}
        required
      />

      <button type="submit">
        Entrar
      </button>

    </form>
  );
}

export default UsuarioLogin;


      