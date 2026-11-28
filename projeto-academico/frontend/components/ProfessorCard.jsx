export default function ProfessorCard({ professor }) {
    return (
        <div>
            <p>ID: {professor.id}</p>
            <h2>{professor.nome}</h2>
            <p>{professor.area}</p>
            <hr />
        </div>
    );
}