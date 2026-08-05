
import './Footer.css'

function Footer() {
  return (
    
    <>
      <footer className="rodape">
        <div className="coluna">
          <h4>Mario To Do List</h4>
          <p>
            ⭐ Missão concluída?
            <br />
            "Um dia sem organização é como um castelo sem princesa."
          </p>
        </div>

        <div className="coluna">
          <h4>Navegação</h4>
          <a href="#">Início</a>
          <a href="#">Tarefas</a>
          <a href="#">Sobre</a>
        </div>

        <div className="coluna">
          <h4>Projeto</h4>
          <p>Desenvolvido em React</p>
          <p>Projeto de estudos</p>
        </div>

        <div className="coluna">
          <h4>Links</h4>
          <a href="https://github.com/Itsfernandesb">Github</a>
          <a href="https://www.linkedin.com/in/hingridfernandes/">Linkedin</a>
          <a href="#"></a>
        </div>
      </footer>

      <div className="copyright">
        © 2026 Mario To Do List • Desenvolvido por Hingrid Fernandes com React ⚛️
      </div>
    </>
  );
}

export default Footer;