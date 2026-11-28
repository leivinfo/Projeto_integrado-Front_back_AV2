export default function AlunoCard({aluno}){
    return (
        <div>
            <h2>{aluno.nome}</h2>
            <p>{aluno.curso?.nome}</p>
        </div>
    );
}