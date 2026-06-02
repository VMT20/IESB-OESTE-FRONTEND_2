import { useRef } from 'react'; // 1. Importamos o useRef
import { PlayCircleIcon } from 'lucide-react';
import { Cycles } from '../Cycles';
import { DefaultButton } from '../DefaultButton';
import { DefaultInput } from '../DefaultInput';
import { useTaskContext } from '../../contexts/TaskContext/useTaskContext';
import type { TaskModel } from '../../models/TaskModel';

export function MainForm() {
  // 2. Puxamos o disparador do contexto global
  const { setState } = useTaskContext();

  // 3. Criamos a referência para "agarrar" o input do HTML
  const taskNameInput = useRef<HTMLInputElement>(null);

  function handleCreateNewTask(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // 4. Verificação de segurança do TypeScript
    if (taskNameInput.current === null) return;

    // 5. Pegamos o valor e removemos espaços inúteis das pontas
    const taskName = taskNameInput.current.value.trim();

    // 6. Validação: impede o usuário de enviar uma tarefa vazia
    if (!taskName) {
      alert('Digite o nome da tarefa!');
      return;
    }

    // 7. Montamos o objeto da nova tarefa baseada no nosso TaskModel
    const newTask: TaskModel = {
      id: Date.now().toString(), // ID único temporário
      name: taskName,
      duration: 1, // Fixo temporariamente (1 minuto para testes rápidos)
      startDate: Date.now(), // Timestamp numérico para ficar perfeito no LocalStorage
      completedDate: null,
      interruptDate: null,
      type: 'workTime', // Fixo temporariamente
    };

    // Calculamos o total de segundos restantes baseados na duração da task
    const secondsRemaining = newTask.duration * 60;

    // 8. Salvando a tarefa e ativando o cronômetro no Estado Global!
    setState((prevState) => {
      return {
        ...prevState,
        activeTask: newTask,
        currentCycle: 1,
        secondsRemaining: secondsRemaining,
        // Adiciona a nova task mantendo o histórico anterior intacto
        tasks: [...prevState.tasks, newTask],
      };
    });

    // 9. Limpamos o campo de texto após o envio bem-sucedido
    taskNameInput.current.value = '';
  }

  return (
    <form onSubmit={handleCreateNewTask} className="form" action="">
      <div className="formRow">
        {/* Passamos a nossa referência para o componente */}
        <DefaultInput
          ref={taskNameInput}
          labelText="task"
          id="meuInput"
          type="text"
          placeholder="No que você vai trabalhar agora?"
        />
      </div>

      <div className="formRow">
        <p>Próximo intervalo é de 25min</p>
      </div>

      <div className="formRow">
        <Cycles />
      </div>

      <div className="formRow">
        <DefaultButton icon={<PlayCircleIcon />} type="submit" />
      </div>
    </form>
  );
}