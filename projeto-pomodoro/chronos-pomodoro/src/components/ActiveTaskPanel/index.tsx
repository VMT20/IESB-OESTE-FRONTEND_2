import { StopCircleIcon } from 'lucide-react';
import { useTaskContext } from '../../contexts/TaskContext/useTaskContext';
import { DefaultButton } from '../DefaultButton';

export function ActiveTaskPanel() {
  const { state, setState } = useTaskContext();

  // Função que desativa o cronômetro e limpa a tarefa ativa
  function handleStopCountdown() {
    setState((prevState) => {
      return {
        ...prevState,
        activeTask: null,
        secondsRemaining: 0,
      };
    });
  }

  return (
    <div className="form" style={{ textAlign: 'center' }}>
      <div className="formRow">
        <p>Trabalhando em: <strong>{state.activeTask?.name}</strong></p>
      </div>

      <div className="formRow">
        <DefaultButton
          icon={<StopCircleIcon />}
          color="red"
          type="button"
          onClick={handleStopCountdown}
        />
      </div>
    </div>
  );
}