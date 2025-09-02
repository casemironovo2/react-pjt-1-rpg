function Saudacao({ wnome }) {
    function gerarSaudacao(walgumNome) {
        return `Olá, ${walgumNome}, tudo bem?`
    }

    return (
        <>
            {wnome && <p>{gerarSaudacao(wnome)}</p>}
        </>
    )
}

export default Saudacao