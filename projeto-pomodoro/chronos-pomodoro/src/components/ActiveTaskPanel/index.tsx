import { StopCircleIcon } from 'lucide-react';
import { useTaskContext } from '../../contexts/TaskContext/useTaskContext';
import { TaskActionTypes } from '../../contexts/TaskContext/TaskActions'; // Importado
import { DefaultButton } from '../DefaultButton';

export function ActiveTaskPanel() {
  // Substituímos o setState pelo dispatch do useReducer
  const { state, dispatch } = useTaskContext();

  function handleStopCountdown() {
    // 🎯 Enviamos o sinal correto que o Reducer espera para limpar o estado
    dispatch({ type: TaskActionTypes.INTERRUPT_TASK });
  }

  return (
    <div className="form" style={{ textAlign: 'center' }}>
      <div className="formRow">
        <p>Trabalhando em: <strong>{state.activeTask?.name}</strong></p>
      </div>

      <div className="formRow">
        <DefaultButton
          aria-label="Interromper tarefa atual"
          title="Interromper tarefa atual"
          icon={<StopCircleIcon />}
          color="red"
          type="button"
          onClick={handleStopCountdown}
        />
      </div>
    </div>
  );
}