function Pessoa({wname, wage, wjob, wcountry}) {
    let yfrutas = ["Brazil", "Argentina", "Germany", "Japan", "Belarus"];
    let yindice = Math.floor(Math.random() * yfrutas.length);
    let ycountry = yfrutas[yindice];
    wcountry = ycountry;

    return (
        <div>
            <p>Name: {wname}</p>
            <p>Age: {wage}</p>
            <p>Job: {wjob}</p>
            <p>Country: {wcountry}</p>
        </div>
    )
}

export default Pessoa