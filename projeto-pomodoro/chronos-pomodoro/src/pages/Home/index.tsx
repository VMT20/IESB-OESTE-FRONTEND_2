import { Container } from '../../components/Container';
import { CountDown } from '../../components/CountDown';
import { MainForm } from '../../components/MainForm';
import { ActiveTaskPanel } from '../../components/ActiveTaskPanel'; // Importado
import { MainTemplate } from '../../templates/MainTemplate';
import { useTaskContext } from '../../contexts/TaskContext/useTaskContext'; // Importado

export function Home() {
  // Puxamos o estado para saber o que renderizar na tela
  const { state } = useTaskContext();

  return (
    <MainTemplate>
      <Container>
        <CountDown />
      </Container>

      <Container>
        {/* 🎯 Se houver uma activeTask exibe o painel do timer, senão exibe o formulário */}
        {state.activeTask ? <ActiveTaskPanel /> : <MainForm />}
      </Container>
    </MainTemplate>
  );
}