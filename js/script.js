/**
 * ACADEMIA FIT - SCRIPT PRINCIPAL
 * Todas as funções principais do aplicativo
 */

// ==================== BANCO DE DADOS ====================

const BANCO_EXERCICIOS = {
    "Peito": [
        { nome: "Supino Reto", series: "4", repeticoes: "8-12", descanso: "60s", video: "VfBpOuqqwO0", emoji: "🏋️", nivel: "Todos" },
        { nome: "Supino Inclinado", series: "3", repeticoes: "10-12", descanso: "60s", video: "8wLj_1LdHx8", emoji: "📈", nivel: "Todos" },
        { nome: "Crucifixo", series: "3", repeticoes: "12-15", descanso: "45s", video: "ytGaGIn3SjE", emoji: "✝️", nivel: "Todos" },
        { nome: "Flexão de Braço", series: "3", repeticoes: "15-20", descanso: "45s", video: "0pkjOk0EiAk", emoji: "👊", nivel: "Iniciante" },
        { nome: "Peck Deck", series: "3", repeticoes: "12-15", descanso: "45s", video: "fwprIMDvI1M", emoji: "🔄", nivel: "Intermediário" }
    ],
    "Costas": [
        { nome: "Barra Fixa", series: "4", repeticoes: "6-10", descanso: "90s", video: "QAODAFT01Qo", emoji: "⬆️", nivel: "Intermediário" },
        { nome: "Remada Curvada", series: "4", repeticoes: "8-12", descanso: "60s", video: "pYcpYhKHku4", emoji: "🚣", nivel: "Todos" },
        { nome: "Puxada Alta", series: "3", repeticoes: "10-12", descanso: "60s", video: "1o8qCGoXhRo", emoji: "👇", nivel: "Todos" },
        { nome: "Remada Cavalinho", series: "3", repeticoes: "10-15", descanso: "45s", video: "9EFNmGaHlWc", emoji: "🐴", nivel: "Iniciante" },
        { nome: "Pulldown", series: "3", repeticoes: "12-15", descanso: "45s", video: "6r7KBkSfkWQ", emoji: "🔽", nivel: "Iniciante" }
    ],
    "Pernas": [
        { nome: "Agachamento Livre", series: "4", repeticoes: "8-12", descanso: "90s", video: "bEv6CCg2BC8", emoji: "🦵", nivel: "Todos" },
        { nome: "Leg Press", series: "3", repeticoes: "10-15", descanso: "60s", video: "IZDj6rqexRs", emoji: "🏋️‍♂️", nivel: "Todos" },
        { nome: "Cadeira Extensora", series: "3", repeticoes: "12-15", descanso: "45s", video: "-a2_iBwOMoc", emoji: "🪑", nivel: "Todos" },
        { nome: "Mesa Flexora", series: "3", repeticoes: "12-15", descanso: "45s", video: "2SHLbB2Y5ZE", emoji: "📊", nivel: "Todos" },
        { nome: "Panturrilha Sentado", series: "4", repeticoes: "15-20", descanso: "30s", video: "AuG3vWxX1fs", emoji: "👟", nivel: "Todos" }
    ],
    "Braços": [
        { nome: "Rosca Direta", series: "4", repeticoes: "10-12", descanso: "60s", video: "vnCRAVDqGz4", emoji: "💪", nivel: "Todos" },
        { nome: "Tríceps Corda", series: "3", repeticoes: "12-15", descanso: "45s", video: "giyqkM6Zrw0", emoji: "🪢", nivel: "Todos" },
        { nome: "Rosca Martelo", series: "3", repeticoes: "10-12", descanso: "45s", video: "FV5kkao9Y7I", emoji: "🔨", nivel: "Intermediário" },
        { nome: "Tríceps Francês", series: "3", repeticoes: "10-12", descanso: "45s", video: "6YgrFh_cVik", emoji: "🇫🇷", nivel: "Intermediário" },
        { nome: "Rosca Scott", series: "3", repeticoes: "10-12", descanso: "45s", video: "xNQRiKVU5z8", emoji: "📐", nivel: "Avançado" }
    ],
    "Ombros": [
        { nome: "Desenvolvimento Militar", series: "4", repeticoes: "8-12", descanso: "60s", video: "l3ZkJOgJgJ8", emoji: "🎖️", nivel: "Todos" },
        { nome: "Elevação Lateral", series: "3", repeticoes: "12-15", descanso: "45s", video: "WJmZk2lG1zA", emoji: "↔️", nivel: "Todos" },
        { nome: "Remada Alta", series: "3", repeticoes: "10-12", descanso: "45s", video: "3R14MnZbcpA", emoji: "⬆️", nivel: "Todos" },
        { nome: "Encolhimento Ombros", series: "3", repeticoes: "12-15", descanso: "45s", video: "HC_x8tFTeYo", emoji: "🤷", nivel: "Intermediário" },
        { nome: "Elevação Frontal", series: "3", repeticoes: "12-15", descanso: "45s", video: "JI-7df1vjYw", emoji: "⬆️", nivel: "Todos" }
    ],
    "Abdomen": [
        { nome: "Abdominal Crunch", series: "3", repeticoes: "15-20", descanso: "30s", video: "Xyd_fa5zoEU", emoji: "🎯", nivel: "Todos" },
        { nome: "Prancha Abdominal", series: "3", repeticoes: "30-60s", descanso: "30s", video: "BQu26ABuVS0", emoji: "🛡️", nivel: "Todos" },
        { nome: "Elevação de Pernas", series: "3", repeticoes: "12-15", descanso: "30s", video: "JM3y_gqW8Ug", emoji: "🦵", nivel: "Intermediário" },
        { nome: "Russian Twist", series: "3", repeticoes: "20-25", descanso: "30s", video: "wkD8rjkodUI", emoji: "🇷🇺", nivel: "Intermediário" },
        { nome: "Abdominal Bicicleta", series: "3", repeticoes: "15-20", descanso: "30s", video: "9FGilxCbdz8", emoji: "🚴", nivel: "Todos" }
    ]
};

const EMOJIS_GRUPOS = {
    "Peito": "🏋️",
    "Costas": "💪",
    "Pernas": "🦵",
    "Braços": "💪",
    "Ombros": "👤",
    "Abdomen": "🎯"
};

const VIDEOS_YOUTUBE = {
    // Peito
    "Supino Reto": "https://www.youtube.com/embed/VfBpOuqqwO0",
    "Supino Inclinado": "https://www.youtube.com/embed/8wLj_1LdHx8",
    "Crucifixo": "https://www.youtube.com/embed/ytGaGIn3SjE",
    "Flexão de Braço": "https://www.youtube.com/embed/0pkjOk0EiAk",
    "Peck Deck": "https://www.youtube.com/embed/fwprIMDvI1M",
    
    // Costas
    "Barra Fixa": "https://www.youtube.com/embed/QAODAFT01Qo",
    "Remada Curvada": "https://www.youtube.com/embed/pYcpYhKHku4",
    "Puxada Alta": "https://www.youtube.com/embed/1o8qCGoXhRo",
    "Remada Cavalinho": "https://www.youtube.com/embed/9EFNmGaHlWc",
    "Pulldown": "https://www.youtube.com/embed/6r7KBkSfkWQ",
    
    // Pernas
    "Agachamento Livre": "https://www.youtube.com/embed/bEv6CCg2BC8",
    "Leg Press": "https://www.youtube.com/embed/IZDj6rqexRs",
    "Cadeira Extensora": "https://www.youtube.com/embed/-a2_iBwOMoc",
    "Mesa Flexora": "https://www.youtube.com/embed/2SHLbB2Y5ZE",
    "Panturrilha Sentado": "https://www.youtube.com/embed/AuG3vWxX1fs",
    
    // Braços
    "Rosca Direta": "https://www.youtube.com/embed/vnCRAVDqGz4",
    "Tríceps Corda": "https://www.youtube.com/embed/giyqkM6Zrw0",
    "Rosca Martelo": "https://www.youtube.com/embed/FV5kkao9Y7I",
    "Tríceps Francês": "https://www.youtube.com/embed/6YgrFh_cVik",
    "Rosca Scott": "https://www.youtube.com/embed/xNQRiKVU5z8",
    
    // Ombros
    "Desenvolvimento Militar": "https://www.youtube.com/embed/l3ZkJOgJgJ8",
    "Elevação Lateral": "https://www.youtube.com/embed/WJmZk2lG1zA",
    "Remada Alta": "https://www.youtube.com/embed/3R14MnZbcpA",
    "Encolhimento Ombros": "https://www.youtube.com/embed/HC_x8tFTeYo",
    "Elevação Frontal": "https://www.youtube.com/embed/JI-7df1vjYw",
    
    // Abdômen
    "Abdominal Crunch": "https://www.youtube.com/embed/Xyd_fa5zoEU",
    "Prancha Abdominal": "https://www.youtube.com/embed/BQu26ABuVS0",
    "Elevação de Pernas": "https://www.youtube.com/embed/JM3y_gqW8Ug",
    "Russian Twist": "https://www.youtube.com/embed/wkD8rjkodUI",
    "Abdominal Bicicleta": "https://www.youtube.com/embed/9FGilxCbdz8"
};

// ==================== FUNÇÕES DE UTILIDADE ====================

/**
 * Salva dados no localStorage
 */
function salvarDados(chave, valor) {
    try {
        localStorage.setItem(chave, JSON.stringify(valor));
        return true;
    } catch (e) {
        console.error("Erro ao salvar no localStorage:", e);
        return false;
    }
}

/**
 * Carrega dados do localStorage
 */
function carregarDados(chave, padrao = null) {
    try {
        const dados = localStorage.getItem(chave);
        return dados ? JSON.parse(dados) : padrao;
    } catch (e) {
        console.error("Erro ao carregar do localStorage:", e);
        return padrao;
    }
}

/**
 * Remove dados do localStorage
 */
function removerDados(chave) {
    localStorage.removeItem(chave);
}

/**
 * Atualiza estatísticas do usuário
 */
function atualizarEstatisticas() {
    let treinosFeitos = parseInt(localStorage.getItem('treinosFeitos')) || 0;
    let exerciciosFeitos = parseInt(localStorage.getItem('exerciciosFeitos')) || 0;
    
    // Salvar primeiro acesso se não existir
    if (!localStorage.getItem('primeiroAcesso')) {
        localStorage.setItem('primeiroAcesso', new Date().toISOString());
    }
    
    return {
        treinosFeitos,
        exerciciosFeitos
    };
}

/**
 * Formata data para exibição
 */
function formatarData(data) {
    const opcoes = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    return new Date(data).toLocaleDateString('pt-BR', opcoes);
}

// ==================== FUNÇÕES DE TREINO ====================

/**
 * Gera um treino personalizado
 */
function gerarTreinoPersonalizado(grupo1, grupo2, nivel) {
    // Validar grupos musculares
    if (grupo1 === grupo2) {
        throw new Error("Selecione grupos musculares diferentes");
    }
    
    if (!grupo1 || !grupo2) {
        throw new Error("Selecione ambos os grupos musculares");
    }
    
    // Gerar exercícios
    const exercicios = gerarExerciciosAleatorios(grupo1, grupo2, nivel);
    
    // Criar objeto do treino
    const treino = {
        id: Date.now(),
        data: new Date().toLocaleDateString('pt-BR'),
        hora: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        grupoMuscular1: grupo1,
        grupoMuscular2: grupo2,
        nivel: nivel,
        exercicios: exercicios,
        duracao: calcularDuracaoTreino(nivel, exercicios.length),
        emoji1: EMOJIS_GRUPOS[grupo1],
        emoji2: EMOJIS_GRUPOS[grupo2],
        concluido: false
    };
    
    // Salvar treino atual
    salvarDados('treinoAtual', treino);
    
    // Incrementar contador de treinos
    let treinosFeitos = parseInt(localStorage.getItem('treinosFeitos')) || 0;
    localStorage.setItem('treinosFeitos', treinosFeitos + 1);
    
    return treino;
}

/**
 * Gera exercícios aleatórios para os grupos selecionados
 */
function gerarExerciciosAleatorios(grupo1, grupo2, nivel) {
    const exerciciosGrupo1 = BANCO_EXERCICIOS[grupo1] || [];
    const exerciciosGrupo2 = BANCO_EXERCICIOS[grupo2] || [];
    
    // Determinar quantidade por grupo baseado no nível
    let qtdPorGrupo;
    switch(nivel) {
        case "Iniciante": qtdPorGrupo = 2; break;
        case "Intermediário": qtdPorGrupo = 3; break;
        case "Avançado": qtdPorGrupo = 3; break;
        default: qtdPorGrupo = 2;
    }
    
    // Selecionar exercícios aleatórios
    const selecionados = [
        ...selecionarAleatorios(exerciciosGrupo1, qtdPorGrupo),
        ...selecionarAleatorios(exerciciosGrupo2, qtdPorGrupo)
    ];
    
    // Ajustar séries baseado no nível
    selecionados.forEach(exercicio => {
        if (nivel === "Iniciante") {
            exercicio.series = String(Math.max(1, parseInt(exercicio.series) - 1));
        } else if (nivel === "Avançado") {
            exercicio.series = String(parseInt(exercicio.series) + 1);
        }
        
        // Adicionar vídeo do YouTube
        exercicio.videoUrl = VIDEOS_YOUTUBE[exercicio.nome] || 
                           "https://www.youtube.com/embed/Xyd_fa5zoEU";
    });
    
    return selecionados;
}

/**
 * Seleciona itens aleatórios de um array
 */
function selecionarAleatorios(array, quantidade) {
    if (!array || array.length === 0) return [];
    
    // Copiar array para não modificar original
    const copia = [...array];
    const resultado = [];
    
    const max = Math.min(quantidade, copia.length);
    for (let i = 0; i < max; i++) {
        const randomIndex = Math.floor(Math.random() * copia.length);
        resultado.push({ ...copia[randomIndex] }); // Clonar objeto
        copia.splice(randomIndex, 1);
    }
    
    return resultado;
}

/**
 * Calcula duração estimada do treino
 */
function calcularDuracaoTreino(nivel, qtdExercicios) {
    const tempoPorExercicio = {
        "Iniciante": 8, // minutos
        "Intermediário": 10,
        "Avançado": 12
    };
    
    const tempo = tempoPorExercicio[nivel] || 10;
    const total = tempo * qtdExercicios;
    
    return `${total}-${total + 15} minutos`;
}

// ==================== FUNÇÕES DE INTERFACE ====================

/**
 * Mostra mensagem de notificação
 */
function mostrarNotificacao(mensagem, tipo = 'info', tempo = 3000) {
    // Criar elemento de notificação
    const notificacao = document.createElement('div');
    notificacao.className = `notificacao notificacao-${tipo}`;
    notificacao.innerHTML = `
        <div class="notificacao-conteudo">
            <span class="notificacao-mensagem">${mensagem}</span>
        </div>
    `;
    
    // Estilos da notificação
    notificacao.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${tipo === 'sucesso' ? 'rgba(0, 255, 136, 0.9)' : 
                     tipo === 'erro' ? 'rgba(255, 0, 0, 0.9)' : 
                     'rgba(0, 204, 255, 0.9)'};
        color: #1a1a2e;
        padding: 15px 25px;
        border-radius: 10px;
        z-index: 9999;
        animation: slideIn 0.3s ease-out;
        max-width: 300px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
    `;
    
    // Adicionar ao body
    document.body.appendChild(notificacao);
    
    // Remover após o tempo especificado
    setTimeout(() => {
        notificacao.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            if (notificacao.parentNode) {
                notificacao.parentNode.removeChild(notificacao);
            }
        }, 300);
    }, tempo);
}

/**
 * Inicializa a página com dados do usuário
 */
function inicializarPagina() {
    // Carregar nome do usuário
    const nomeUsuario = carregarDados('usuarioNome');
    if (nomeUsuario && document.getElementById('nomeUsuario')) {
        document.getElementById('nomeUsuario').textContent = nomeUsuario;
    }
    
    // Atualizar data atual
    if (document.getElementById('dataAtual')) {
        document.getElementById('dataAtual').textContent = formatarData(new Date());
    }
    
    // Verificar se há treino atual
    const treinoAtual = carregarDados('treinoAtual');
    if (treinoAtual && document.getElementById('treinoStatus')) {
        document.getElementById('treinoStatus').innerHTML = `
            <strong>${treinoAtual.grupoMuscular1} e ${treinoAtual.grupoMuscular2}</strong><br>
            Nível: ${treinoAtual.nivel} • ${treinoAtual.duracao}
        `;
    }
    
    // Atualizar estatísticas
    const stats = atualizarEstatisticas();
    if (document.getElementById('treinosFeitos')) {
        document.getElementById('treinosFeitos').textContent = stats.treinosFeitos;
    }
    if (document.getElementById('exerciciosFeitos')) {
        document.getElementById('exerciciosFeitos').textContent = stats.exerciciosFeitos;
    }
}

/**
 * Preenche a lista de exercícios na página de treino
 */
function preencherListaExercicios(exercicios, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = '';
    
    exercicios.forEach((exercicio, index) => {
        const exercicioHTML = `
            <div class="exercicio-card">
                <div class="exercicio-header">
                    <div>
                        <span class="exercicio-emoji">${exercicio.emoji || '🏋️'}</span>
                        <span class="exercicio-nome">${exercicio.nome}</span>
                    </div>
                    <div style="color: #a0a0c0; font-size: 0.9em;">
                        Exercício ${index + 1} de ${exercicios.length}
                    </div>
                </div>
                
                <div class="exercicio-detalhes">
                    <div class="detalhe-item">
                        <div class="detalhe-label">SÉRIES</div>
                        <div class="detalhe-value">${exercicio.series}</div>
                    </div>
                    <div class="detalhe-item">
                        <div class="detalhe-label">REPETIÇÕES</div>
                        <div class="detalhe-value">${exercicio.repeticoes}</div>
                    </div>
                    <div class="detalhe-item">
                        <div class="detalhe-label">DESCANSO</div>
                        <div class="detalhe-value">${exercicio.descanso || '60s'}</div>
                    </div>
                </div>
                
                <button class="video-btn" onclick="abrirVideoExercicio('${exercicio.nome}')">
                    ▶ Assistir Tutorial
                </button>
            </div>
        `;
        
        container.innerHTML += exercicioHTML;
    });
}

/**
 * Abre vídeo do exercício
 */
function abrirVideoExercicio(exercicioNome) {
    const videoUrl = VIDEOS_YOUTUBE[exercicioNome];
    if (videoUrl) {
        // Salvar vídeo atual
        salvarDados('videoAtual', videoUrl);
        salvarDados('exercicioAtual', exercicioNome);
        
        // Abrir na página de vídeos
        window.open('videos.html', '_blank');
    } else {
        mostrarNotificacao('Vídeo não encontrado para este exercício', 'erro');
    }
}

// ==================== FUNÇÕES DE NAVEGAÇÃO ====================

/**
 * Navega para uma página
 */
function navegarPara(pagina) {
    window.location.href = pagina;
}

/**
 * Volta para a página anterior
 */
function voltar() {
    window.history.back();
}

/**
 * Sai do aplicativo (limpa dados)
 */
function sairAplicativo() {
    if (confirm('Deseja realmente sair? Seus treinos serão mantidos, mas você precisará entrar novamente.')) {
        removerDados('usuarioNome');
        navegarPara('index.html');
    }
}

// ==================== INICIALIZAÇÃO ====================

/**
 * Inicializa o aplicativo quando a página carrega
 */
document.addEventListener('DOMContentLoaded', function() {
    // Adicionar estilos CSS para notificações
    const estilosNotificacao = document.createElement('style');
    estilosNotificacao.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(estilosNotificacao);
    
    // Inicializar página
    inicializarPagina();
    
    // Adicionar evento de tecla ESC para sair
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && e.ctrlKey) {
            sairAplicativo();
        }
    });
});

// ==================== EXPORTAÇÕES (para uso nos arquivos HTML) ====================

// Torna as funções disponíveis globalmente
window.AcademiaFit = {
    // Banco de dados
    BANCO_EXERCICIOS,
    EMOJIS_GRUPOS,
    VIDEOS_YOUTUBE,
    
    // Funções de utilidade
    salvarDados,
    carregarDados,
    removerDados,
    atualizarEstatisticas,
    formatarData,
    
    // Funções de treino
    gerarTreinoPersonalizado,
    gerarExerciciosAleatorios,
    selecionarAleatorios,
    calcularDuracaoTreino,
    
    // Funções de interface
    mostrarNotificacao,
    inicializarPagina,
    preencherListaExercicios,
    abrirVideoExercicio,
    
    // Funções de navegação
    navegarPara,
    voltar,
    sairAplicativo
};

// Funções globais para uso direto nos arquivos HTML
window.gerarTreinoPersonalizado = gerarTreinoPersonalizado;
window.abrirVideoExercicio = abrirVideoExercicio;
window.navegarPara = navegarPara;
window.voltar = voltar;
window.sairAplicativo = sairAplicativo;
window.mostrarNotificacao = mostrarNotificacao;