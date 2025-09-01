import { useState } from "react";

export default function Page2() {
    function cadastrarUsuario(e) {
        e.preventDefault()
        window.alert(`Usuário cadastrado com sucesso! User: ${name} | Password: ${password}`)
    }

    const [name, setName] = useState('Nome Padrão')
    const [password, setPassword] = useState('')

    return (
      <div>
        <h1>Page 2</h1>
        <h2>Form</h2>
        <form onSubmit={cadastrarUsuario}>
            <div>
                <label htmlFor="Name">NAME: </label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                 />
            </div>
            <div>
                <label htmlFor="Password">PASSWORD: </label>
                <input
                    type="password"
                    id="password"
                    name="password"
                    placeholder="Enter your password"
                    onChange={(e) => setPassword(e.target.value)}
                 />
            </div>
            <div>
                <input type="submit" value="Sign Up" />
            </div>
        </form>       
      </div>
    );
}