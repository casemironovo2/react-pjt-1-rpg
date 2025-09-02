import { Link } from 'react-router-dom'
import styles from './Navbar.module.css'

function Navbar () {
    return (
        <nav className={styles.list}>
        <Link to="/Page1" className={styles.item}>Page1</Link>
        <Link to="/Page2" className={styles.item}>Page2</Link>
        <Link to="/Page3" className={styles.item}>Page3</Link>
        <Link to="/Page4" className={styles.item}>Page4</Link>
        <Link to="/Page5" className={styles.item}>Page5</Link>
      </nav>
    )
}

export default Navbar