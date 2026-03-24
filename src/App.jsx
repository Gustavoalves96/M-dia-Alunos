import { useState } from 'react'
import { useForm } from 'react-hook-form'
import './App.css'

function App() {
  const [resultado, setResultado] = useState(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      nome: '',
      nota1: '',
      nota2: '',
    },
  })

  function obterSituacao(media) {
    if (media < 4) return 'reprovado'
    if (media < 6) return 'exame'
    return 'aprovado'
  }

  function onSubmit(data) {
    const nota1 = Number(data.nota1)
    const nota2 = Number(data.nota2)
    const media = (nota1 + nota2) / 2
    const situacao = obterSituacao(media)

    setResultado({
      nome: data.nome.trim(),
      media,
      situacao,
    })
  }

  function novoAluno() {
    reset()
    setResultado(null)
  }

  return (
    <main className="container">
      <h1>Cálculo de Média do Aluno</h1>

      <form className="formulario" onSubmit={handleSubmit(onSubmit)}>
        <div className="campo">
          <label htmlFor="nome">Nome do aluno</label>
          <input
            id="nome"
            type="text"
            placeholder="Digite o nome"
            {...register('nome', {
              required: 'Informe o nome do aluno.',
              validate: (value) =>
                value.trim().length > 0 || 'O nome não pode ficar vazio.',
            })}
          />
          {errors.nome && <p className="erro">{errors.nome.message}</p>}
        </div>

        <div className="campo">
          <label htmlFor="nota1">1ª nota</label>
          <input
            id="nota1"
            type="number"
            step="0.1"
            placeholder="0 a 10"
            {...register('nota1', {
              required: 'Informe a primeira nota.',
              valueAsNumber: true,
              min: { value: 0, message: 'A nota deve ser maior ou igual a 0.' },
              max: { value: 10, message: 'A nota deve ser menor ou igual a 10.' },
            })}
          />
          {errors.nota1 && <p className="erro">{errors.nota1.message}</p>}
        </div>

        <div className="campo">
          <label htmlFor="nota2">2ª nota</label>
          <input
            id="nota2"
            type="number"
            step="0.1"
            placeholder="0 a 10"
            {...register('nota2', {
              required: 'Informe a segunda nota.',
              valueAsNumber: true,
              min: { value: 0, message: 'A nota deve ser maior ou igual a 0.' },
              max: { value: 10, message: 'A nota deve ser menor ou igual a 10.' },
            })}
          />
          {errors.nota2 && <p className="erro">{errors.nota2.message}</p>}
        </div>

        <div className="acoes">
          <button type="submit">Calcular</button>
          <button type="button" className="secundario" onClick={novoAluno}>
            Novo Aluno
          </button>
        </div>
      </form>

      {resultado && (
        <section className={`resultado ${resultado.situacao}`}>
          <h2>Resultado</h2>
          <p>
            Aluno: <strong>{resultado.nome}</strong>
          </p>
          <p>
            Média: <strong>{resultado.media.toFixed(2)}</strong>
          </p>
          <p>
            Situação:{' '}
            <strong>
              {resultado.situacao === 'reprovado' && 'Reprovado'}
              {resultado.situacao === 'exame' && 'Em exame'}
              {resultado.situacao === 'aprovado' && 'Aprovado'}
            </strong>
          </p>
        </section>
      )}
    </main>
  )
}

export default App
