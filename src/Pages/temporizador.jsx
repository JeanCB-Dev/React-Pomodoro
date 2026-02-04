import { useState, useEffect } from "react";

export function Temporizador() {
  const [time, setTime] = useState(0);
  const [rodando, setRodando] = useState(false);

  useEffect(() => {
    if (!rodando) return;

    const intervalo = setInterval(() => {
      setTime((tempo) => tempo + 1);
    }, 1000);

    return () => clearInterval(intervalo);
  }, [rodando]);

  return (
    <div className="temporizador">
      <h1>Tempo: {time}s</h1>
      <button type="button" onClick={() => setRodando(true)}>Start</button> <p></p>
      <button type="button" onClick={() => setRodando(false)}>Stop</button>
      <p></p>
      <button type="button"
        onClick={() => {
          setTime(0);
        }}
      >
        Resetar timer
      </button>
    </div>  
  );
}
