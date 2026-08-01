import './Header.css'

function Header(){

    return(
        <header className="cabecalho">

            <h1>MARIO TO DO LIST</h1>

            <nav className="cabecalho-menu">
                <a href="">Dia-a-dia</a>
                <a href="">Mensal</a>
                <a href="">Anual</a>
                <a href="">Longo prazo</a>
            </nav>
        </header>
    )
} 

export default Header