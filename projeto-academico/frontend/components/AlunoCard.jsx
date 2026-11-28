export default function AlunoCard({aluno, onEditar, onExcluir}){
    return (
        <div>
            <p>ID: {aluno.id}</p>
            <h2>{aluno.nome}</h2>
            <p>{aluno.curso?.nome}</p>
            <button onClick = {() => onEditar(aluno)} style={{ marginRight: '12px'}}>Editar</button>
            <button onClick={onExcluir}>Excluir</button>
            <hr />
        </div>
    );
}