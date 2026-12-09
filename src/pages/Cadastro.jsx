import UsuarioCadastro from '../components/usuarioCadastro';
import { Link } from 'react-router-dom';

function Cadastro() {

  return (
    <div className="cadastro-container">

      <UsuarioCadastro />

       <Link to="/Login"> Já tem uma conta? Faça login</Link>

    </div>
  );
}

export default Cadastro;