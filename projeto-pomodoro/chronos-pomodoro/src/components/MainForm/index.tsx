import { useRef } from 'react';
import { PlayCircleIcon, StopCircleIcon } from 'lucide-react'; // 1. Importado StopCircleIcon (Prática 1)
import { Cycles } from '../Cycles';
import { DefaultButton } from '../DefaultButton';
import { DefaultInput } from '../DefaultInput';
import { useTaskContext } from '../../contexts/TaskContext/useTaskContext';
import { getNextCycle } from '../../utils/getNextCycle';
import { getNextCycleType } from '../../utils/getNextCycleType';
import type { TaskModel } from '../../models/TaskModel';

export function MainForm() {
  const { state, setState } = useTaskContext();
  const taskNameInput = useRef<HTMLInputElement>(null);

  const nextCycle = getNextCycle(state.currentCycle);
  const nextCycleType = getNextCycleType(nextCycle);

  function handleCreateNewTask(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (taskNameInput.current === null) return;

    const taskName = taskNameInput.current.value.trim();

    if (!taskName) {
      alert('Digite o nome da tarefa!');
      return;
    }

    const dynamicDuration = state.config[nextCycleType];

    const newTask: TaskModel = {
      id: Date.now().toString(),
      name: taskName,
      duration: dynamicDuration,
      startDate: Date.now(),
      completedDate: null,
      interruptDate: null,
      type: nextCycleType,
    };

    const secondsRemaining = newTask.duration * 60;

    setState((prevState) => {
      return {
        ...prevState,
        activeTask: newTask,
        currentCycle: nextCycle,
        secondsRemaining: secondsRemaining,
        tasks: [...prevState.tasks, newTask],
      };
    });

    taskNameInput.current.value = '';
  }

  // 🎯 2. Função para interromper a tarefa e salvar o momento exato no histórico (Prática 2 e 3)
  function handleInterruptTask() {
    setState((prevState) => {
      return {
        ...prevState,
        activeTask: null, // Remove a tarefa ativa do painel (Prática 2)
        secondsRemaining: 0, // Zera os segundos totais (Prática 2)
        formattedSecondsRemaining: '00:00', // Zera o texto do relógio (Prática 2)

        // 🎯 Prática 3: Percorremos o array criando uma cópia segura e injetando o interruptDate
        tasks: prevState.tasks.map((task) => {
          if (prevState.activeTask && prevState.activeTask.id === task.id) {
            return { ...task, interruptDate: Date.now() }; // Alvo encontrado!
          }
          return task; // Devolve as outras intactas
        }),
      };
    });
  }

  return (
    <form onSubmit={handleCreateNewTask} className="form" action="">
      <div className="formRow">
        <DefaultInput
          ref={taskNameInput}
          labelText="task"
          id="meuInput"
          type="text"
          placeholder="No que você vai trabalhar agora?"
          disabled={!!state.activeTask}
        />
      </div>

      <div className="formRow">
        <p>Próximo intervalo é de {state.config[nextCycleType]}min</p>
      </div>

      {state.currentCycle > 0 && (
        <div className="formRow">
          <Cycles />
        </div>
      )}

      <div className="formRow">
        {/* 🎯 3. Resolução do Bug de Reconciliação: checagens lógicas independentes (&&) (Prática 2) */}
        {!state.activeTask && (
          <DefaultButton
            aria-label="Iniciar nova tarefa"
            title="Iniciar nova tarefa"
            type="submit"
            icon={<PlayCircleIcon />}
          />
        )}

        {!!state.activeTask && (
          <DefaultButton
            aria-label="Interromper tarefa atual"
            title="Interromper tarefa atual"
            type="button" // Obrigatório para não disparar o form sozinho (Prática 1)
            color="red"
            icon={<StopCircleIcon />}
            onClick={handleInterruptTask}
            key="botao_button" // Chave única que força o React a recriar o elemento do zero (Prática 2)
          />
        )}
      </div>
    </form>
  );
}