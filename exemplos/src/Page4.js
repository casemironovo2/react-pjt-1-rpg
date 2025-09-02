import { useState } from "react";
import OutraLista from './components/OutraLista'

export default function Page4() {
    const [ymeusItens, setYmeusItens] = useState(['React', 'Vue', 'Angular']);

    function preencherItens() {
        setYmeusItens(['React', 'Vue', 'Angular']);
    }

    function apagarItens() {
        setYmeusItens([]);
    }

    return(
        <div>
            <button onClick={preencherItens}>Preencher Itens</button>
            <button onClick={apagarItens}>Apagar Itens</button>
            <h1>Renderização de Listas</h1>
            <OutraLista witens={ymeusItens} />
        </div>
    )
}