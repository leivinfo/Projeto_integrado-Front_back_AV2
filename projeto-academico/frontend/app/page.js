import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1 className="text-3xl font-bold text-center"> Sistema Acadêmico</h1>
      <div>        
        <Link href="/cursos"><h2 className="text-center">Ver Cursos</h2></Link>
      </div>

      <div>
        <Link href="/alunos"><h2 className="text-center">Ver Professores</h2></Link>
      </div>

      <div>        
        <Link href="/professores"><h2 className="text-center">Ver Alunos</h2></Link>
      </div>
    </main>
  );




}
