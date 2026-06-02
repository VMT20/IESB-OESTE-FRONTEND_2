import { useState, useEffect } from 'react';
import { initialTaskState } from './initialTaskState';
import { TaskContext } from './TaskContext';

type TaskContextProviderProps = {
  children: React.ReactNode;
};

export function TaskContextProvider({ children }: TaskContextProviderProps) {
  const [state, setState] = useState(initialTaskState);

  // 🎯 1. Efeito que faz o cronômetro rodar direto da nuvem
  useEffect(() => {
    let interval: number;

    // Se existir uma tarefa ativa, o cronômetro precisa rodar!
    if (state.activeTask) {
      interval = setInterval(() => {
        setState((prevState) => {
          const nextSeconds = prevState.secondsRemaining - 1;

          // Se o tempo acabar, limpa o timer e zera a tarefa ativa
          if (nextSeconds <= 0) {
            clearInterval(interval);
            return {
              ...prevState,
              activeTask: null,
              secondsRemaining: 0,
              formattedSecondsRemaining: '00:00',
            };
          }

          // Formatação dos minutos e segundos (ex: 09:05)
          const minutesAmount = Math.floor(nextSeconds / 60);
          const secondsAmount = nextSeconds % 60;
          const minutes = String(minutesAmount).padStart(2, '0');
          const seconds = String(secondsAmount).padStart(2, '0');

          return {
            ...prevState,
            secondsRemaining: nextSeconds,
            formattedSecondsRemaining: `${minutes}:${seconds}`,
          };
        });
      }, 1000);
    }

    // 🧹 Limpeza do intervalo ao parar a tarefa
    return () => clearInterval(interval);
  }, [state.activeTask]);

  return (
    <TaskContext.Provider value={{ state, setState }}>
      {children}
    </TaskContext.Provider>
  );
}