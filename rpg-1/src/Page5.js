import { useState } from "react";
import SeuNome from "./components/SeuNome";
import Saudacao from "./components/Saudacao";

export default function Page5() {
    const [ynome, ysetNome] = useState()
    
    return(
        <div>
            <h1>State Lift</h1>
            <SeuNome wSetNome={ysetNome} />
            <Saudacao wnome={ynome} />
        </div>
    )
}
