export default function ProfessorCard({ professor }) {
    return (
        <div>
            <p>ID: {professor.id}</p>
            <h2>Nome: {professor.nome}</h2>
            <p>Área: {professor.area}</p>
            <hr />
        </div>
    );
}