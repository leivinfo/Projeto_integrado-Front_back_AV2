export default function ProfessorCard({ professor }) {
    return (
        <div>
            <h2>{professor.nome}</h2>
            <p>{professor.area}</p>
        </div>
    );
}