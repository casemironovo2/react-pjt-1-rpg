function ListItem(wprops) {
    let ymarcas = ["Ferrari", "Fiat", "BMW", "Chevrolet", "BYD"];
    let yindice = Math.floor(Math.random() * ymarcas.length);
    let ymark = ymarcas[yindice];
    return(
        <>
            <li>{ymark}</li>
        </>
    )
}

export default ListItem