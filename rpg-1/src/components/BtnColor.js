import styles from './BtnColor.module.css'

function BtnColor() {
    function changeColor() {
        var ycor = [0, 1, 2, 3, 4, 5]
        let ymarcas = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "a", "b", "c", "d", "e", "f"];

        for (var yn = 0; yn < 6; yn++)
        {
            let yindice = Math.floor(Math.random() * ymarcas.length);
            ycor[yn] = ymarcas[yindice];
        }
        
        document.querySelector("button").style.backgroundColor = "#" + ycor[0] + ycor[1] + ycor[2] + ycor[3] + ycor[4] + ycor[5];
        document.querySelector("button").onmouseover = () => document.querySelector("button").style.filter = "brightness(85%)";
        document.querySelector("button").onmouseout  = () => document.querySelector("button").style.filter = "brightness(100%)";
        
    }
    return (
        <div>
            <p>Clique para mudar a cor de fundo do botão:</p>
            <button className={styles.btnColor} onClick={changeColor}>Ativar</button>
        </div>
    )
}

export default BtnColor
