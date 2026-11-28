"use client";

import {useState, useEffect} from 'react'
import AlunoCard from '@/components/AlunoCard';

export default function AlunosPage() {
    const [alunos, setAlunos] = useState([]); //armazena a lista em alunos e set atualiza a lista.

    useEffect(() => {
        async function buscarAlunos() {
            const resposta = await fetch("http://localhost:3001/alunos");
            const dados = await resposta.json();

            setAlunos(dados);            
        }

        buscarAlunos();
    }, []); //[] indica que o useEffect deve ser executado quano o componente for montado
    //e evita que a requisicao se repita a cada renderizacao

    
    async function adicionarAluno() {
        const resposta = await fetch("http://localhost:3001/alunos", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({nome, cursoId: Number(cursoId)}),
        });
    
        if (!resposta.ok){
            throw new Error("Não foi possível adicionar novo Aluno.");
        }

        const respostaLista = await fetch("http://localhost:3001/alunos");
        if (!respostaLista.ok) {
            throw new Error("Não foi possível atualizar a lista de alunos.");
        }

        setAlunos(await respostaLista.json());
    }

    return (
        <main>
            <button onClick={adicionarAluno}>Adicionar aluno</button>

            {alunos.map((aluno) => (
                <AlunoCard key={aluno.id} aluno={aluno}/>
            ))}
        </main>
    );
}
