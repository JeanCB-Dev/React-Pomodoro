import "./style.css";
import { Temporizador } from '../temporizador'

export function Home() {
  return (
    <div className="container">
      <form>
        <h1>Timer</h1>
        <div className="timer"><Temporizador /></div>
      
      </form>

      {/*{times.map((time) => (
        <div key={time.vez} className="card">
          <span><p>Execução nº: {time.vez}</p></span>
          <span><p>Tempo: {time.tempo} minutos</p></span>
          <span><p>Descanso: {time.sleep} minutos</p></span>
        </div>
      ))} */}
      
    </div>
  );
}
