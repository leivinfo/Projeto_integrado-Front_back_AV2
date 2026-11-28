export default function CursoCard({ curso }) {
    return (
        <div>
            <p>ID: {curso.id}</p>
            <h2>Curso: {curso.nome}</h2>
            <p>Duração: {curso.duracao}</p>
            <p>Professor: {curso.professor?.nome}</p>
            <hr />
        </div>
    );
}