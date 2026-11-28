import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors())
app.use(express.json());

const PORT = 3001;



let professores =[
    {id: 1, nome: 'Thomas Sankara', area: 'Chefe de Estado'},
    {id: 2, nome: 'Linus Torvalds', area: 'Cientista da computação'}
];

let alunos = [
    {id: 1, nome: 'Ibrahim Traoré', cursoId: 1},
    {id: 2, nome: 'Gabe Newell', cursoId: 2}
];

let cursos = [
    {id: 1, nome: 'História', duracao: 180, professorId: 1},
    {id: 2, nome: 'Eng. de Software', duracao: 120, professorId: 2}
];



const gerarId = (lista) => (lista.length > 0 ? lista[lista.length -1].id +1 : 1)

//Rota raiz

app.get('/', (req, res) =>{
    res.json({mensagem: 'API rodando!'});
});


//Rota professores
app.get('/professores', (req, res) => res.json(professores));

app.post('/professores', (req, res) => {
    const {nome, area} = req.body;
    if (!nome || !area) {
        return res.status(400).json({ erro: 'Nome e especialidade são obrigatórios'})
    }

    const novoProfessor = {id: gerarId(professores), nome, area};
    professores.push(novoProfessor);
    res.status(201).json(novoProfessor);
});

//Rota cursos

app.get('/cursos', (req, res) =>{
    //retorna o curso trazendo o professor vinculado
    const cursosDetalhados = cursos.map(curso => ({
        ...curso, professor: professores.find(p => p.id === curso.professorId) || null
    }));
    res.json(cursosDetalhados);
});

app.post('/cursos', (req, res) =>{
    const {nome, duracao, professorId} = req.body;

    if (!nome || !professorId) {
        return res.status(400).json({ erro: 'Nome e ID do professor são obrigatórios'})
    }

    //validação da chave estrangeira professorId
    const existeProfessor = professores.some(p => p.id === Number(professorId));
    if (!existeProfessor) {
        return res.status(400).json({ erro: 'ID do professor informado não existe'})
    }

    const novoCurso = {
        id: gerarId(cursos),
        nome,
        duracao,
        professorId: Number(professorId)
    };

    cursos.push(novoCurso);
    res.status(201).json(novoCurso);
});

//rota alunos
app.get('/alunos', (req, res) => {
    const alunosDetalhados = alunos.map(aluno =>{
        const curso = cursos.find(c => c.id === aluno.cursoId) || null;
        const professor = curso ? professores.find(p => p.id === curso.professorId) || null : null;

        return { ...aluno,
            curso: curso ? { id: curso.id, nome: curso.nome, professor } : null
        };
    });
    res.json(alunosDetalhados)
});

app.post('/alunos', (req, res) =>{
    const { nome, cursoId} = req.body;

    if (!nome || !cursoId) {
        return res.status(400). json({ erro: 'Nome e Curso são obrigatórios'});
    }

    //valida se o cursoId exite
    const cursoExiste = cursos.some(c => c.id === Number(cursoId));
    if (!cursoExiste) {
        return res.status(404).json({erro: 'Curso informado não existe'});
    }

    const novoAluno = {
        id: gerarId(alunos),
        nome,
        cursoId: Number(cursoId)
    };
    
    alunos.push(novoAluno);
    res.status(201).json(novoAluno);
});


app.delete('/alunos/:id', (req, res) => {
    const id = Number(req.params.id);
    //Procurar index do usuário
    const index = alunos.findIndex(aluno => aluno.id === id);
    // retorna -1 se não encontrar
    if (index === -1) {
        return res.status(404).json({mensagem: 'Usuário não encontrado'})
    }

    //remove 1 elemento do array a partir do index encontrado
    alunos.splice(index, 1);

    
    return res.status(200).json({
        mensagem: `Aluno de ID ${id} removido com sucesso.`,
        listaAlunos : alunos
    });
});

app.put('/alunos/:id', (req, res) =>{

    const id = Number(req.params.id);
    const index = alunos.findIndex(aluno => aluno.id === id);
    
    if (index === -1) {
        return res.status(404).json({mensagem: 'Usuário não encontrado'})
    }

    //valida se o body tem alguma informação, caso contrario retorna erro, impedindo que inputs vazios sejam gravados
    const {nome, cursoId} = req.body;

    if (!nome || !cursoId){
        return res.status(400).json({erro: 'Nome e Curso são obrigatorios'});
    }

    if (!cursos.some(c => c.id === Number(cursoId))) {
        return res.status(404).json({erro: 'Curso informado não existe'})
    }

    //atualiza o item da lista no index econtrado
    alunos[index] = {id, nome, cursoId: Number(cursoId)};

    return res.status(200).json({
        mensagem: 'Aluno atualizado com sucesso!',
        aluno: alunos[index]
    });
});

/*
//rota alunos
app.get('/alunos', (req,res) => {
    res.json(alunos);
});
*/

//listar aluno específico
app.get('/alunos/:id', (req, res) => {
    const id = Number(req.params.id);
    const aluno = alunos.find(u => u.id === id);

    if (!aluno) {
        return res.status(404).json({ erro: 'Usuário não encontrado'})
    }

    res.json(aluno);
});


app.listen(PORT, () =>{
    console.log(`Serivdor rodando em http://localhost:${PORT}`);
});