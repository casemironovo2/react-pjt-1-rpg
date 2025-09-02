
import HelloWorld from './components/HelloWorld';
import Pessoa from './components/Pessoa';
import List from './components/List';
import Evento from './components/BtnColor';

export default function Page1() {
    var ynewName = ''
    const yurl = 'https://via.placeholder.com/150'

    return (
      <div>
        <h1>Page</h1>
        <h2>Alterando o JSX</h2>
        <p>Olá, {ynewName}!</p>
        <img src={yurl}></img>
        <HelloWorld />
        <HelloWorld />
        <HelloWorld />
        <Pessoa wname="Rodrigo" wage="38" wjob="AOE"/>
        <List />
        <Evento />
      </div>
    );
}
