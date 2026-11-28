export default function AlunoCard({aluno, onEditar, onExcluir}){
    return (
        <div>
            <h2>{aluno.nome}</h2>
            <p>{aluno.curso?.nome}</p>
            <button onClick = {onEditar}>Editar</button>
            <button onClick={onExcluir}>Excluir</button>
        </div>
    );
}