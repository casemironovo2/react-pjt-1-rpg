import styles from './HelloWorld.module.css'

function HelloWorld() {
    let ynumero = Math.floor(Math.random() * 100)

    return (
        <div className={styles.helloWorldContainer}>
            <h5 className={styles.helloWorldContent}>Hello, World (Component text), nº aleatório: {ynumero}!</h5>
        </div>
    )

}

export default HelloWorld