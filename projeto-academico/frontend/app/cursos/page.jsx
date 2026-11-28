"use client";

import { useState, useEffect } from "react";
import CursoCard from "@/components/CursoCard";
import { Fragment } from "react";

const API = "https://opulent-space-halibut-69qvgwv6474w34gp9-3001.app.github.dev";

export default function CursosPage() {
    const [cursos, setCursos] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");
    const [nome, setNome] = useState("");
    const [duracao, setDuracao] = useState("");
    const [professorId, setProfessorId] = useState("");

    async function buscarCursos() {
        const resposta = await fetch(`${API}/cursos`);
        if (!resposta.ok) {
            throw new Error("Não foi possível buscar os cursos.");
        }
        return resposta.json();
    }

    useEffect(() => {
        async function carregar() {
            try {
                setCursos(await buscarCursos());
            } catch (error) {
                setErro(error.message);
            } finally {
                setCarregando(false);
            }
        }
        carregar();
    }, []);

    async function adicionarCurso() {
        try {
            const resposta = await fetch(`${API}/cursos`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    nome,
                    duracao: Number(duracao),
                    professorId: Number(professorId),
                }),
            });

            if (!resposta.ok) {
                throw new Error("Não foi possível adicionar o curso.");
            }

            setCursos(await buscarCursos());
            setNome("");
            setDuracao("");
            setProfessorId("");
        } catch (error) {
            setErro(error.message);
        }
    }

    if (carregando) {
        return <p>Carregando cursos...</p>;
    }

    if (erro) {
        return <p>Erro: {erro}</p>;
    }

    return (
        <main>
            <h1>Lista de Cursos</h1>

            <input
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Nome"
            />
            <input
                value={duracao}
                onChange={(e) => setDuracao(e.target.value)}
                placeholder="Duração (horas)"
            />
            <input
                value={professorId}
                onChange={(e) => setProfessorId(e.target.value)}
                placeholder="ID do professor"
            />
            <button onClick={adicionarCurso}>Adicionar curso</button>
            <hr />
            
            {cursos.map((curso) => (
                <CursoCard key={curso.id} curso={curso} />
            ))}
            
        </main>
    );
}