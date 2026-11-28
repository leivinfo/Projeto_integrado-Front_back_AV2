"use client";

import { useState, useEffect } from "react";
import ProfessorCard from "@/components/ProfessorCard";

const API = "https://opulent-space-halibut-69qvgwv6474w34gp9-3001.app.github.dev";

export default function ProfessoresPage() {
    const [professores, setProfessores] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");
    const [nome, setNome] = useState("");
    const [area, setArea] = useState("");

    async function buscarProfessores() {
        const resposta = await fetch(`${API}/professores`);
        if (!resposta.ok) {
            throw new Error("Não foi possível buscar os professores.");
        }
        return resposta.json();
    }

    useEffect(() => {
        async function carregar() {
            try {
                setProfessores(await buscarProfessores());
            } catch (error) {
                setErro(error.message);
            } finally {
                setCarregando(false);
            }
        }
        carregar();
    }, []);

    async function adicionarProfessor() {
        try {
            const resposta = await fetch(`${API}/professores`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ nome, area }),
            });

            if (!resposta.ok) {
                throw new Error("Não foi possível adicionar o professor.");
            }

            setProfessores(await buscarProfessores());
            setNome("");
            setArea("");
        } catch (error) {
            setErro(error.message);
        }
    }

    if (carregando) {
        return <p>Carregando professores...</p>;
    }

    if (erro) {
        return <p>Erro: {erro}</p>;
    }

    return (
        <main>
            <h1>Lista de Professores</h1>

            <input
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Nome"
            />
            <input
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="Área"
            />
            <button onClick={adicionarProfessor}>Adicionar professor</button>
            <hr />
            
            {professores.map((professor) => (
                <ProfessorCard key={professor.id} professor={professor} />
            ))}
        </main>
    );
}