import {useState, useEffect, use} from 'react'
import '../css/estilo.css'

const Tarefas = () => {

    // Hook - useState - manipula o estado da variável
    const [tarefas,setTarefas]=useState(()=>{
        const salvarTarefas = localStorage.getItem("item-tarefa");
        return salvarTarefas ? JSON.parse(salvarTarefas) : [];
    });

    const [campo,setCampo]=useState("");
    // HOOK - useEffect - Realiza o efeito colateral, nesse exemplo vai mostrar a tarefa adicionada em tempo real
    useEffect(()=>{
        localStorage.setItem("item-tarefa",JSON.stringify(tarefas))
    },[tarefas])

    // FUNÇÃO ADICIONAR TAREFA
    const AdicionarTarefa =(e)=>{
      e.preventDefault(); 
      // Previne que a página se recarregue automaticamente
      // Valida se o campo estiver vazio
      if (!campo.trim()) return; // se campo não for vazio, retorna ele

      // novo objeto
      const novaTarefa= {
      id: Date.now(),
      texto:campo,
      }
      setTarefas([...tarefas,novaTarefa]);
      setCampo('');
    }

    // FUNÇÃO REMOVER TAREFA
    const RemoverTarefa=(id)=>{
      // VERIFICA SE O ID DA TAREFA ATUAL É DIFERENTE DO ID QUE DESEJA APAGAR
      // SE O ID FOR IGUAL(TAREFA QUE DESEJA APAGAR) A CONDIÇÃO RETORNA FALSO
      // E O ITEM É EXCLUÍDO
      const apagarTarefa = tarefas.filter((tarefa)=> tarefa.id !== id);
      setTarefas(apagarTarefa);
    }

  return (
  <div className="max-w-md mx-auto mt-10 bg-amber-100 rounded-2xl shadow-lg shadow-amber-200 border border-amber-300">
    <h1 className="text-2xl font-bold text-pink-300 mb-6 text-center">Minha Lista de Tarefas</h1>
    <form onSubmit={AdicionarTarefa} className="flex gap-2 mb-6">
      <input 
      type="text" 
      value={campo} 
      onChange={(e)=>setCampo(e.target.value)}
      placeholder='Digite sua Tarefa'
      className="ml-4 flex-1 px-4 py-2 border border-pink-300 rounded-2xl focus:outline-none text-black placeholder:text-gray-600"
      />
      <button type="submit" className="mr-4 bg-pink-300 hover:bg-amber-200 text-amber-100 hover:text-pink-400 font-medium px-5 py-2 rounded-2xl transition-colors cursor-pointer ">Adicionar</button>
    </form>
      
      <ul className="space-y-3">
        {tarefas.map((tarefa)=>(
          <li key={tarefa.id} className="m-4 flex items-center justify-between p-3 bg-amber-50 border border-pink-300 rounded-2xl shadow-sm hover:bg-pink-100 transition-colors">
            <span>{tarefa.texto}</span>
            <button onClick={() => RemoverTarefa(tarefa.id)} className="bg-red-300 hover:bg-amber-200 text-amber-100 hover:text-red-400 font-medium px-5 py-2 rounded-2xl transition-colors cursor-pointer ">Excluir</button>
          </li>
        ))}
      </ul>
      {/*Compara se não tiver tarefas deixa a mensagem nenhuma tarefa salva*/}
      {tarefas.length === 0 && <p className="text-center italic mt-4">Nenhuma Tarefa Salva</p>}
    </div>
  )
}

export default Tarefas
