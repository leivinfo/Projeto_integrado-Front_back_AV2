"use client";

import {useState, useEffect} from 'react'
import AlunoCard from '@/components/AlunoCard';
import ProfessorCard from "@components/ProfessorCard";

const API = "https://opulent-space-halibut-69qvgwv6474w34gp9-3001.app.github.dev";

export default function AlunosPage() {
    const [alunos, setAlunos] = useState([]); //armazena a lista em alunos e set atualiza a lista.
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");
    const [nome, setNome] = useState("");
    const [cursoId, setCursoId] = useState("");
    
    async function buscarAlunos() {
        const resposta = await fetch(`${API}/alunos`);
        if (!resposta.ok) {
            throw new Error("Nao foi possivel buscar os alunos.")
        }
        
        return resposta.json();
    }

    useEffect(() => {
        async function carregar() {
            try {
                setAlunos(await buscarAlunos());
            } catch (error) {
                setErro(error.message);
            } finally {
                setCarregando(false);
            }
        }
        
        carregar();
    }, []); //[] indica que o useEffect deve ser executado quano o componente for montado
    //e evita que a requisicao se repita a cada renderizacao

    // POST
    async function adicionarAluno() {
        try {
            const resposta = await fetch(`${API}/alunos`, {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({nome, cursoId: Number(cursoId)}),
            })
            if (!resposta.ok) {
                throw new Error("Não foi possível adicionar novo aluno.");
            }

            setAlunos(await buscarAlunos());
            setNome("");
            setCursoId("");
        } catch (error) {
            setErro(error.message);
        }
    }

    // PUT
    async function editarAluno(id) {
        try {
            const resposta = await fetch(`${API}/alunos/${id}`, {
                method: "PUT",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({nome, cursoId: Number(cursoId)}),
            });

            if (!resposta.ok) {
                throw new Error("nao foi possivel editar aluno.");
            }

            setAlunos(await buscarAlunos());
            setNome("");
            setCursoId("");
        } catch (error) {
            setErro(error.message);
        }
    }

    // NOVO: DELETE
    async function excluirAluno(id) {
        try {
            const resposta = await fetch(`${API}/alunos/${id}`, {
                method: "DELETE",
            });

            if (!resposta.ok) {
                throw new Error("Não foi possível excluir o aluno.");
            }

            setAlunos(await buscarAlunos());
        } catch (error) {
            setErro(error.message);
        }
    }

    if (carregando) {
        return <p>Carregando alunos...</p>;
    }

    if (erro) {
        return <p>Erro: {erro}</p>
    }

    return (
        <main>

            <h1>Lista de Alunos</h1>

            <input
                value = {nome}
                onChange = {(e) => setNome(e.target.value)}
                placeholder = "Nome"
            />
            
            <input
                value = {cursoId}
                onChange = {(e) => setCursoId(e.target.value)}
                placeholder = "ID do curso"
            />
            
            <button onClick = {adicionarAluno}>Adicionar aluno</button>

            {alunos.map((aluno) =>(
                <AlunoCard 
                key={aluno.id}
                aluno={aluno}
                onEditar={() => editarAluno(aluno.id)}
                onExcluir={() => excluirAluno(aluno.id)}
                />
            ))}

        </main>
    );
}