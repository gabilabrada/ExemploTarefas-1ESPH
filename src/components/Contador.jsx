import {useState} from 'react'
const Contador = () => {

    // HOOK - useState - manipula o estado da variável
    const [contador,setContador]=useState(0);


  return (
    <>
    <h1>Contagem inicial: {contador}</h1>
    <button onClick={()=>setContador(contador+1)}>Aumentar</button>
    <button onClick={() => setContador(contador - 1)}>Diminuir</button>
    <button onClick={() => setContador(contador * 2)}>Multiplicar por 2</button>
    <button onClick={() => setContador(contador ** 2)}>Elevar ao quadrado</button>

    </>
  )
}

export default Contador
