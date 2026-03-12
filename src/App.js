import logo from './bux.png'
import './App.css';
import { useState } from 'react';

function App() {

  const [name1, setName1] = useState("BXU");
  const [rang, setRang] = useState("");
  const [amount, setamount] = useState(0);
  const [collor,setcollor]=useState('')


function setname() {
  let a = Math.floor(Math.random() * 10 + 1);
  setName1(a);
  setamount(a);

  if (a < 4) {
    setRang("past bal");
    setcollor('txt-red')
  } 
  else if (a <= 7) {
    setRang("urtacha bal");
    setcollor('txt-yellow')
  } 
  else {
    setRang("yuqori bal");
        setcollor('txt-green')

  }
}

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />

        <p>1-24 att uquvchilari</p>

        <h1>bal: {amount}</h1>
        <h2 className={collor}>{rang}</h2>

        <button onClick={setname}>save</button>

      </header>
    </div>
  );
}

export default App;