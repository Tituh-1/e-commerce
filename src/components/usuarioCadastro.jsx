import { useState } from 'react';
import { salvarCliente } from '../database/db';


function UsuarioCadastro() {

  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [cpf, setCpf] = useState('');
  const [telefone, setTelefone] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');

  async function cadastrarUsuario(e) {
    e.preventDefault();

    if (senha !== confirmarSenha) {
      alert('As senhas não coincidem!');
      return;
    }

    const usuario = {
      nome,
      email,
      cpf,
      telefone,
      senha
    };

    try {

    await salvarCliente(usuario);

    alert('Cadastro realizado com sucesso!');
  }
  catch (error) {
    console.error('Erro ao salvar o cliente:', error);
    alert('Ocorreu um erro ao cadastrar. Por favor, tente novamente.');
  }
}

  return (

    <div className="container-login">

    <div className="cadastro-container">

      <h1>Cadastre-se</h1>

      <form onSubmit={cadastrarUsuario} className="form-login">

        <input
          type="text"
          placeholder="Nome completo"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="CPF"
          value={cpf}
          onChange={(e) => setCpf(e.target.value)}
          required
        />

        <input
          type="tel"
          placeholder="Telefone"
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Confirme sua senha"
          value={confirmarSenha}
          onChange={(e) => setConfirmarSenha(e.target.value)}
          required
        />

        <button type="submit">
          Cadastrar
        </button>

      </form>

    </div>

    </div>
  );
}

export default UsuarioCadastro;