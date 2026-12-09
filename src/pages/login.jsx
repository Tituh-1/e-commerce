import UsuarioLogin from '../components/UsuarioLogin';
import { Link } from 'react-router-dom';

function Login() {
  return (
    <div className="login-container">

      <h1>Entrar na minha conta</h1>

      <UsuarioLogin />

      <p>
        Não possui uma conta?
        <Link to="/Cadastro"> Cadastre-se</Link>
      </p>

    </div>
  );
}

export default Login;