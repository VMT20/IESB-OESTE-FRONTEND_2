import { useState, useEffect } from 'react';
import { Container } from './components/Container';
import { Logo } from './components/Logo';
import { Menu } from './components/Menu';
import { CountDown } from './components/CountDown';
import { DefaultInput } from './components/DefaultInput';
import { Cycles } from './components/Cycles';
import { DefaultButton } from './components/DefaultButton';
import { Footer } from './components/Footer';
import { PlayCircleIcon, StopCircleIcon } from 'lucide-react';

import './styles/theme.css';
import './styles/global.css';

export function App() {
  const [task, setTask] = useState('');
  const [activeTask, setActiveTask] = useState('');
  const [isActive, setIsActive] = useState(false);
  const [amountSecondsPassed, setAmountSecondsPassed] = useState(0);

  const totalSeconds = 25 * 60;

  // 🌟 O ajuste está aqui: os cálculos matemáticos precisam vir ANTES dos efeitos!
  const currentSeconds = isActive ? totalSeconds - amountSecondsPassed : totalSeconds;
  
  const minutesAmount = Math.floor(currentSeconds / 60);
  const secondsAmount = currentSeconds % 60;

  const minutes = String(minutesAmount).padStart(2, '0');
  const seconds = String(secondsAmount).padStart(2, '0');

  // Efeito 1: O Intervalo do Cronômetro
  useEffect(() => {
    let interval: number;

    if (isActive) {
      interval = setInterval(() => {
        setAmountSecondsPassed((passed) => {
          if (passed >= totalSeconds) {
            clearInterval(interval);
            setIsActive(false);
            return 0;
          }
          return passed + 1;
        });
      }, 1000);
    }

    return () => {
      clearInterval(interval);
    };
  }, [isActive, totalSeconds]);

  // Efeito 2: Atualiza o título da aba do navegador
  useEffect(() => {
    if (isActive) {
      document.title = `${minutes}:${seconds} | Chronos`;
    } else {
      document.title = 'Chronos Pomodoro';
    }
  }, [minutes, seconds, isActive]);

  function handleStartCountdown(event: React.FormEvent) {
    event.preventDefault();
    if (!task.trim()) return;

    setActiveTask(task);
    setIsActive(true);
    setAmountSecondsPassed(0);
  }

  function handleStopCountdown() {
    setIsActive(false);
    setActiveTask('');
    setAmountSecondsPassed(0);
    setTask('');
  }

  return (
    <>
      <Container>
        <Logo />
      </Container>

      <Container>
        <Menu />
      </Container>

      <Container>
        <CountDown minutes={minutes} seconds={seconds} />
      </Container>

      <Container>
        <form className="form" onSubmit={handleStartCountdown}>
          <div className="formRow">
            <DefaultInput 
              id="meuInput" 
              type="text" 
              labelText="task" 
              placeholder="No que você está trabalhando?" 
              value={task}
              onChange={(e) => setTask(e.target.value)}
              disabled={isActive}
            />
          </div>

          <div className="formRow">
            <p>
              {isActive 
                ? `Trabalhando em: ${activeTask}` 
                : 'Crie uma nova tarefa para iniciar seu ciclo! 🚀'
              }
            </p>
          </div>

          <div className="formRow">
            <Cycles />
          </div>

          <div className="formRow">
            {isActive ? (
              <DefaultButton 
                icon={<StopCircleIcon />} 
                color="red" 
                type="button" 
                onClick={handleStopCountdown}
              />
            ) : (
              <DefaultButton 
                icon={<PlayCircleIcon />} 
                type="submit" 
              />
            )}
          </div>
        </form>
      </Container>

      <Container>
        <Footer />
      </Container>
    </>
  );
}