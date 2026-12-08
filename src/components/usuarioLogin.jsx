import { useState } from 'react';
import { buscarCliente } from '../database/db';

function UsuarioLogin() {

  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');

  async function entrar(e) {
    e.preventDefault();

    try {
      const cliente = await buscarCliente(usuario);

      if (!cliente) {
        alert('Usuário não encontrado!');
        return;
      }

      if (cliente.senha !== senha) {
        alert('Senha incorreta!');
        return;
      }

       alert(`Bem-vindo(a), ${cliente.nome}!`);
    }
    catch (error) {
      console.error('Erro ao buscar o cliente:', error);
      alert('Ocorreu um erro ao tentar entrar. Por favor, tente novamente.');
    }

  }

  return (

    <div className="container-login">

    <form onSubmit={entrar} className="form-login">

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

      </div> 
  );
}

export default UsuarioLogin;


      