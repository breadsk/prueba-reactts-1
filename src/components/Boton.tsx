

interface BotonProps {
    accion:string,
    estilo:string
}

export const Boton = ({accion,estilo}:BotonProps) => {
  return (
    <div>
        <button className={`btn ${estilo}`}>
            {accion}
        </button>
    </div>
  )
}

