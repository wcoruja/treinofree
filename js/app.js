/**
 * ACADEMIA FIT - SCRIPT PRINCIPAL
 * Funções globais compartilhadas entre todas as páginas
 */

// CONFIGURAÇÕES DO APP
const APP_CONFIG = {
    nome: "Academia Fit",
    versao: "1.0.0",
    treinoValidadeDias: 7,
    nivelPadrao: "Iniciante"
};

// FUNÇÕES DE UTILIDADE
function formatarData(data) {
    return new Date(data).toLocaleDateString('pt-BR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
}

function atualizarAvatar() {
    const nome = localStorage.getItem('usuarioNome');
    const avatares = document.querySelectorAll('#userAvatar, .avatar');
    
    avatares.forEach(avatar => {
        if (avatar && nome && nome.length > 0) {
            avatar.textContent = nome.charAt(0).toUpperCase();
        }
    });
}

function verificarUsuario() {
    const nomeUsuario = localStorage.getItem('usuarioNome');
    if (!nomeUsuario && !window.location.pathname.includes('index.html')) {
        window.location.href = 'index.html';
        return false;
    }
    return true;
}

// FUNÇÕES DE TREINO
function verificarTreinoValido() {
    const treinoStr = localStorage.getItem('treinoAtual');
    if (!treinoStr) return false;
    
    try {
        const treino = JSON.parse(treinoStr);
        if (!treino.dataGeracao) return false;
        
        const dataGeracao = new Date(treino.dataGeracao);
        const hoje = new Date();
        const diasPassados = Math.floor((hoje - dataGeracao) / (1000 * 60 * 60 * 24));
        
        return diasPassados < APP_CONFIG.treinoValidadeDias;
    } catch (e) {
        return false;
    }
}

function gerarTreinoAutomatico() {
    const grupos = ["Peito", "Costas", "Pernas", "Braços", "Ombros", "Abdomen"];
    
    // Escolher grupos diferentes
    const grupo1 = grupos[Math.floor(Math.random() * grupos.length)];
    let grupo2;
    do {
        grupo2 = grupos[Math.floor(Math.random() * grupos.length)];
    } while (grupo2 === grupo1);
    
    // Determinar nível (70% iniciante)
    const chance = Math.random();
    let nivel = APP_CONFIG.nivelPadrao;
    if (chance > 0.8) nivel = "Avançado";
    else if (chance > 0.5) nivel = "Intermediário";
    
    // Emojis dos grupos
    const emojis = {
        "Peito": "🏋️",
        "Costas": "💪", 
        "Pernas": "🦵",
        "Braços": "💪",
        "Ombros": "👤",
        "Abdomen": "🎯"
    };
    
    // Exercícios básicos
    const exerciciosBase = {
        "Peito": [
            { nome: "Supino Reto", series: "3", repeticoes: "10-12", descanso: "60s", emoji: "🏋️" },
            { nome: "Flexão de Braço", series: "3", repeticoes: "15-20", descanso: "45s", emoji: "👊" }
        ],
        "Costas": [
            { nome: "Remada Curvada", series: "3", repeticoes: "10-12", descanso: "60s", emoji: "🚣" },
            { nome: "Puxada Alta", series: "3", repeticoes: "10-12", descanso: "60s", emoji: "👇" }
        ],
        "Pernas": [
            { nome: "Agachamento Livre", series: "3", repeticoes: "10-12", descanso: "90s", emoji: "🦵" },
            { nome: "Leg Press", series: "3", repeticoes: "12-15", descanso: "60s", emoji: "🏋️‍♂️" }
        ],
        "Braços": [
            { nome: "Rosca Direta", series: "3", repeticoes: "10-12", descanso: "60s", emoji: "💪" },
            { nome: "Tríceps Corda", series: "3", repeticoes: "12-15", descanso: "45s", emoji: "🪢" }
        ],
        "Ombros": [
            { nome: "Desenvolvimento Militar", series: "3", repeticoes: "10-12", descanso: "60s", emoji: "🎖️" },
            { nome: "Elevação Lateral", series: "3", repeticoes: "12-15", descanso: "45s", emoji: "↔️" }
        ],
        "Abdomen": [
            { nome: "Abdominal Crunch", series: "3", repeticoes: "15-20", descanso: "30s", emoji: "🎯" },
            { nome: "Prancha Abdominal", series: "3", repeticoes: "30-60s", descanso: "30s", emoji: "🛡️" }
        ]
    };
    
    // Gerar exercícios
    const exercicios = [
        ...(exerciciosBase[grupo1] || []).slice(0, 2),
        ...(exerciciosBase[grupo2] || []).slice(0, 2)
    ];
    
    // Ajustar para nível
    exercicios.forEach(ex => {
        if (nivel === "Avançado") {
            ex.series = "4";
            if (ex.descanso.includes("60")) ex.descanso = "45s";
        }
    });
    
    // Calcular duração
    let duracao = "45-60 minutos";
    if (nivel === "Intermediário") duracao = "60-75 minutos";
    if (nivel === "Avançado") duracao = "75-90 minutos";
    
    // Criar objeto do treino
    const treino = {
        id: Date.now(),
        data: new Date().toLocaleDateString('pt-BR'),
        hora: new Date().toLocaleTimeString('pt-BR', {hour: '2-digit', minute:'2-digit'}),
        grupoMuscular1: grupo1,
        grupoMuscular2: grupo2,
        nivel: nivel,
        duracao: duracao,
        emoji1: emojis[grupo1],
        emoji2: emojis[grupo2],
        autoGerado: true,
        dataGeracao: new Date().toISOString(),
        exercicios: exercicios
    };
    
    // Salvar
    localStorage.setItem('treinoAtual', JSON.stringify(treino));
    
    // Atualizar estatísticas
    let treinosGerados = parseInt(localStorage.getItem('treinosGerados') || '0');
    localStorage.setItem('treinosGerados', treinosGerados + 1);
    
    return treino;
}

// INICIALIZAÇÃO GLOBAL
document.addEventListener('DOMContentLoaded', function() {
    console.log(`${APP_CONFIG.nome} v${APP_CONFIG.versao} carregado`);
    
    // Verificar usuário (exceto na página inicial)
    if (!window.location.pathname.includes('index.html')) {
        verificarUsuario();
    }
    
    // Atualizar avatar se existir
    atualizarAvatar();
});

// EXPORTAR FUNÇÕES PARA USO GLOBAL
window.AcademiaFit = {
    config: APP_CONFIG,
    formatarData,
    atualizarAvatar,
    verificarUsuario,
    verificarTreinoValido,
    gerarTreinoAutomatico
};