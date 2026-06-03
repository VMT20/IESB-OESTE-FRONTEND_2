import { useState, useReducer } from 'react'; // 1. Importamos o useReducer
import { initialTaskState } from './initialTaskState';
import { TaskContext } from './TaskContext';

type TaskContextProviderProps = {
  children: React.ReactNode;
};

export function TaskContextProvider({ children }: TaskContextProviderProps) {
  const [state, setState] = useState(initialTaskState);

  // 🧹 2. Comentamos o useEffect antigo do cronômetro temporariamente para focar no conceito
  /*
  useEffect(() => {
    ... lógica do timer ...
  }, [state.activeTask]);
  */

  // 🎯 3. Criamos a estrutura básica do useReducer (O Contador)
  const [numero, dispatch] = useReducer((state: number, action: string) => {
    console.log('Estado atual:', state, '| Ação disparada:', action);

    // O switch/case avalia qual botão deu a ordem e executa a matemática correta
    switch (action) {
      case 'INCREMENT':
        return state + 1;
      case 'DECREMENT':
        return state - 1;
      case 'INITIAL_STATE':
        return 0;
      default:
        return state; // Fallback: se a ação não existir, devolve o estado intacto
    }
  }, 0); // 0 é o valor inicial do nosso contador

  return (
    <TaskContext.Provider value={{ state, setState }}>
      {/* 🎯 4. Escondemos o {children} temporariamente e renderizamos o laboratório de testes */}
      <div style={{ textAlign: 'center', color: '#fff', marginTop: '10rem', fontFamily: 'sans-serif' }}>
        <h1>O número é: {numero}</h1>
        
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem' }}>
          <button 
            style={{ padding: '0.75rem 1.5rem', cursor: 'pointer', fontWeight: 'bold' }}
            onClick={() => dispatch('INCREMENT')}
          >
            Incrementar
          </button>

          <button 
            style={{ padding: '0.75rem 1.5rem', cursor: 'pointer', fontWeight: 'bold' }}
            onClick={() => dispatch('DECREMENT')}
          >
            Decrementar
          </button>

          <button 
            style={{ padding: '0.75rem 1.5rem', cursor: 'pointer', fontWeight: 'bold', backgroundColor: '#e63838', color: '#fff', border: 'none' }}
            onClick={() => dispatch('INITIAL_STATE')}
          >
            ZERAR
          </button>
        </div>
      </div>
    </TaskContext.Provider>
  );
}