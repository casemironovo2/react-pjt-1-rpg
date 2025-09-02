import { useState } from "react";

function Condicional() {
    const [email, setEmail] = useState()
    const [userEmail, setUserEmail] = useState()

    function enviarEmail(e) {
        e.preventDefault()
        setUserEmail(email)
        window.alert(`Email criado com sucesso!`)
    }

    function limparEmail() {
        setUserEmail('')
        window.alert(`Email apagado com sucesso!`)
    }

    return (
        <div>
            <h2>Cadastre o seu E-mail:</h2>
            <form>
                <input
                    type="email"
                    placeholder="Digite o seu e-mail..."
                    onChange={(e) => setEmail(e.target.value)}
                />
                <button type="submit" onClick={enviarEmail}>
                    Criar E-mail
                </button>
                {userEmail && (
                    <div>
                       <p> O e-mail do usuário é: {userEmail}</p>
                       <button onClick={limparEmail}>Limpar E-mail</button>
                       <p>Conteúdo renderizado de forma condicional</p>
                    </div>
                )}
            </form>
        </div>
    )
}

export default Condicional