function OutraLista({ witens} ) {
    return(
        <>
            <h3>Lista de Frameworks:</h3>
            {witens.length > 0 ? (
                witens.map((yitem, yindex) => <p key={yindex}>{yitem}</p>)
            ) : (
                <p>Não há itens na lista para serem exibidos!</p>
            )}
        </>
    )
}

export default OutraLista