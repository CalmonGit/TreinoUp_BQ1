// =====================================================================
//  TreinoUp BQ1 · Força com controle de diástase abdominal (~0,5 cm)
//  Fonte: "Planejamento de treino & reabilitação do core" (PDF).
//  A = membros inferiores e estabilidade · B = membros superiores e postura
//  C = protocolo diário de reabilitação do core (10–15 min, antes do treino ou em casa)
//  unit: 'kg' = carga normal | 'bw' = só repetições | 'add' = carga adicional
//  ru = palavra que aparece no lugar de "reps"; rh = título da coluna (padrão REPS)
// =====================================================================

const RESPIRA = 'Solte o ar na hora do esforço puxando o umbigo para dentro. Nunca prenda a respiração.';

const EXERCISES = {
  // ---------- C · core diário ----------
  diaphragmatic_breathing: {
    name: 'Respiração diafragmática com ativação do transverso', en: 'Diaphragmatic Breathing with Transverse Abdominis Activation',
    reps: '10', unit: 'bw', ru: 'respirações', rh: 'RESP', muscles: 'Transverso do abdômen, assoalho pélvico, diafragma',
    cues: ['Deitada de barriga para cima, joelhos dobrados e pés apoiados.', 'Inspire pelo nariz abrindo as costelas para os lados.', 'Solte o ar pela boca levando o umbigo suavemente em direção às costas e contraindo o períneo (como se segurasse o xixi).', 'Mantenha a lombar na posição natural, sem esmagar contra o chão.'],
    mistakes: ['Encher só a barriga para cima, sem abrir as costelas.', 'Achatar a lombar com força.', 'Fazer rápido: cada respiração deve ser lenta.'],
  },
  glute_bridge_breathing: {
    name: 'Elevação pélvica (ponte) com foco respiratório', en: 'Glute Bridge with Breathing',
    reps: '12', unit: 'bw', muscles: 'Glúteos, transverso do abdômen, posterior de coxa',
    cues: ['Mesma posição da respiração: deitada, joelhos dobrados.', 'Inspire parada.', 'Solte o ar ativando o abdômen e suba o quadril apertando os glúteos.', 'Desça devagar inspirando.'],
    mistakes: ['Barriga estufar no alto da ponte.', 'Subir demais e arquear a lombar.'],
  },
  dead_bug_adapted: {
    name: 'Dead bug (inseto morto) adaptado', en: 'Dead Bug (modified)',
    reps: '8-10', perSide: true, unit: 'bw', muscles: 'Transverso e reto do abdômen',
    cues: ['Deitada, joelhos dobrados a 90° no ar (posição de cadeirinha) e braços esticados para o teto.', 'Solte o ar e estique só uma perna para a frente.', 'Desça a perna só até onde a lombar continua apoiada.', 'Volte inspirando e troque de lado.'],
    mistakes: ['Descer a perna demais e arquear a lombar.', 'Mexer braço e perna rápido, sem respirar.'],
  },
  bear_hold: {
    name: 'Quatro apoios com joelhos elevados (bear hold)', en: 'Bear Hold',
    reps: '10-15', unit: 'bw', ru: 's de isometria', rh: 'SEG', muscles: 'Transverso do abdômen, ombros, quadríceps',
    cues: ['Mãos abaixo dos ombros e joelhos abaixo do quadril.', 'Solte o ar, ative o abdômen e tire os joelhos só 2 a 4 dedos do chão.', 'Coluna reta e respiração curta e contínua durante a isometria.', 'Anote os segundos na coluna SEG.'],
    mistakes: ['Prender a respiração.', 'Barriga caindo para o chão ou formando um cone.', 'Subir o quadril alto demais.'],
  },

  // ---------- A · membros inferiores e estabilidade ----------
  goblet_squat: {
    name: 'Agachamento livre ou goblet squat', en: 'Goblet Squat',
    reps: '10-12', unit: 'kg', muscles: 'Quadríceps, glúteos, adutores',
    cues: ['Halter ou kettlebell junto ao peito (no goblet), cotovelos para baixo.', 'Pés um pouco mais largos que o quadril, pontas levemente para fora.', 'Desça com o tronco firme e os joelhos acompanhando as pontas dos pés.', 'Solte o ar na subida ativando o core.'],
    mistakes: ['Prender a respiração para subir.', 'Joelhos caindo para dentro.', 'Calcanhar saindo do chão.'],
  },
  leg_press_45: {
    name: 'Leg press 45°', en: 'Leg Press 45 degree',
    reps: '12', unit: 'kg', muscles: 'Quadríceps, glúteos',
    cues: ['Costas e quadril bem apoiados no banco.', 'Pés no meio da plataforma, na largura do quadril.', 'Desça só até onde a lombar e o quadril continuam colados no banco.', 'Solte o ar ao empurrar, sem travar o joelho no topo.'],
    mistakes: ['Descer demais e tirar o quadril do banco.', 'Prender o ar ao empurrar.'],
  },
  seated_leg_extension: {
    name: 'Cadeira extensora', en: 'Seated Leg Extensions',
    reps: '12-15', unit: 'kg', muscles: 'Quadríceps',
    cues: ['Joelho alinhado ao eixo da máquina.', 'Coluna bem apoiada no encosto e mãos nas alças.', 'Solte o ar ao estender e segure 1 s no alto.', 'Desça devagar.'],
    mistakes: ['Chutar o peso.', 'Afastar as costas do encosto.'],
  },
  lying_leg_curl: {
    name: 'Mesa flexora', en: 'Lying Leg Curls',
    reps: '12', unit: 'kg', muscles: 'Posterior de coxa',
    cues: ['Deitada de bruços, joelho logo depois da borda do banco.', 'Quadril colado no banco durante todo o movimento.', 'Solte o ar ao flexionar os joelhos.', 'Volte devagar.'],
    mistakes: ['Arquear a lombar (hiperextensão) na subida.', 'Quadril saindo do banco.'],
  },
  standing_calf_raise: {
    name: 'Panturrilha em pé', en: 'Standing Calf Raise',
    reps: '15', unit: 'kg', muscles: 'Panturrilha',
    cues: ['Postura alinhada e abdômen contraído.', 'Desça o calcanhar até alongar.', 'Suba na ponta dos pés soltando o ar e segure 1 s.'],
    mistakes: ['Amplitude curta, quicando.', 'Projetar a barriga para a frente.'],
  },

  // ---------- B · membros superiores e postura ----------
  lat_pulldown: {
    name: 'Puxada frontal na polia', en: 'Lat Pulldowns',
    reps: '10-12', unit: 'kg', muscles: 'Dorsais, bíceps, meio das costas',
    cues: ['Coxas presas no apoio, pegada um pouco mais larga que os ombros.', 'Peito alto, leve inclinação para trás.', 'Solte o ar ao puxar a barra até o alto do peito.', 'Suba devagar até esticar os braços.'],
    mistakes: ['Jogar o tronco para trás para puxar.', 'Prender a respiração.'],
  },
  seated_cable_row: {
    name: 'Remada baixa sentada', en: 'Seated Cable Row',
    reps: '10-12', unit: 'kg', muscles: 'Meio das costas, dorsais, bíceps',
    cues: ['Sentada, joelhos levemente dobrados, tronco firme.', 'Solte o ar ao puxar os cotovelos para trás juntando as escápulas.', 'Volte devagar sem curvar a lombar.'],
    mistakes: ['Balançar o tronco para a frente e para trás.', 'Encolher os ombros.'],
  },
  flat_db_press: {
    name: 'Supino reto com halteres', en: 'Flat Dumbbell Press',
    reps: '10-12', unit: 'kg', muscles: 'Peitoral, ombro (frente), tríceps',
    cues: ['Pés apoiados no chão ou no banco para proteger a lombar.', 'Escápulas juntas, cotovelos a ~45–60° do tronco.', 'Solte o ar ao empurrar.', 'Desça controlando até a linha do peito.'],
    mistakes: ['Arquear demais a lombar.', 'Cotovelos totalmente abertos.'],
  },
  seated_db_shoulder_press: {
    name: 'Desenvolvimento com halteres (sentada)', en: 'Seated Dumbbell Shoulder Press',
    reps: '10-12', unit: 'kg', muscles: 'Ombros, tríceps',
    cues: ['Sentada com encosto, costas apoiadas.', 'Halteres na altura das orelhas, cotovelos levemente à frente.', 'Solte o ar ao empurrar para cima.', 'Desça até perto do queixo.'],
    mistakes: ['Arquear a lombar para ajudar.', 'Prender o ar no esforço.'],
  },
  cable_pushdown: {
    name: 'Tríceps na polia', en: 'Cable Pushdowns',
    reps: '12', unit: 'kg', muscles: 'Tríceps',
    cues: ['Cotovelos colados ao corpo.', 'Abdômen firme, sem balançar o tronco.', 'Solte o ar ao estender os braços.', 'Volte devagar até ~90°.'],
    mistakes: ['Usar o peso do corpo para empurrar.', 'Cotovelos indo para a frente.'],
  },
  barbell_curl: {
    name: 'Rosca direta', en: 'Barbell Curl',
    reps: '12', unit: 'kg', muscles: 'Bíceps',
    cues: ['Em pé, abdômen firme e cotovelos ao lado do corpo.', 'Solte o ar ao subir a barra.', 'Desça devagar até quase esticar os braços.'],
    mistakes: ['Balançar o tronco para subir o peso.', 'Afastar os cotovelos do corpo.'],
  },
};
Object.values(EXERCISES).forEach(e => { if (!e.cues.includes(RESPIRA)) e.cues.push(RESPIRA); });

// Vídeo padrão de cada exercício. Prioridade: Jeremy Ethier; sem vídeo dele, Leandro Twin ou fisioterapeutas.
// Se a pessoa colar outro link no app, o dela vale no lugar deste.
const VIDEOS = {
  goblet_squat: 'gcNh17Ckjgg', leg_press_45: 'nY8UsiAqwds', seated_leg_extension: 'el3oHblB5DM',
  lying_leg_curl: '2-ULaRrQa7c', standing_calf_raise: '824pMjvGXgc', lat_pulldown: 'pJM_rHhluK8',
  flat_db_press: 'QsYre__-aro', seated_db_shoulder_press: 'QAQ64hK4Xxs', cable_pushdown: '3jxrjl4B8-U',
  barbell_curl: 'jjnJHhzZUUM', seated_cable_row: 'OZm1LtuJ8l0',
  diaphragmatic_breathing: 'W9Gx6sT-W1A', glute_bridge_breathing: 'PhTDzR0TpZs', dead_bug_adapted: 'GbSC02oU3To',
  bear_hold: 'Z68gfocVEh0',
};
const JER = 'Jeremy Ethier, em inglês';
const FISIO = 'fisioterapeutas da Hinge Health (em inglês; dá para ligar a legenda traduzida no ⚙ do vídeo)';
const VIDEO_AUTOR = {
  goblet_squat: JER + ' · técnica do agachamento (ele mostra com barra)', flat_db_press: JER + ' · erros do supino com halteres',
  seated_db_shoulder_press: JER + ' · desenvolvimento (ele mostra com barra; a técnica é a mesma com halteres)',
  cable_pushdown: JER + ' · erros no treino de tríceps', barbell_curl: JER + ' · erros da rosca bíceps',
  seated_cable_row: 'Dr. Paulo Gentil, pesquisador em treinamento de força (UFG)',
  diaphragmatic_breathing: FISIO, glute_bridge_breathing: FISIO + '. Faça a versão da série: soltando o ar ao subir', dead_bug_adapted: FISIO + '. Na série, estique só a perna e mantenha a lombar apoiada',
  bear_hold: 'E3 Rehab, clínica de fisioterapia (sem fala; joelhos só 2 a 4 dedos do chão e sem prender o ar)',
};
Object.entries(VIDEOS).forEach(([id, v]) => { EXERCISES[id].yt = 'https://www.youtube.com/watch?v=' + v; EXERCISES[id].ytAutor = VIDEO_AUTOR[id] || 'Leandro Twin'; });

// p(...) => séries anteriores [kg, reps]; para 'bw' só reps.
const s = (...rows) => rows.map(r => Array.isArray(r) ? { kg: r[0], reps: r[1] } : { kg: null, reps: r });

const PROGRAM = {
  A: {
    title: 'Treino A', subtitle: 'Inferiores e estabilidade',
    blocks: [
      { ex: 'goblet_squat', sets: 3, rest: 75, note: 'Descanso de 60 a 90 s', prev: [] },
      { ex: 'leg_press_45', sets: 3, rest: 60, prev: [] },
      { ex: 'seated_leg_extension', sets: 3, rest: 50, prev: [] },
      { ex: 'lying_leg_curl', sets: 3, rest: 60, prev: [] },
      { ex: 'standing_calf_raise', sets: 3, rest: 45, prev: [] },
    ],
  },
  B: {
    title: 'Treino B', subtitle: 'Superiores e postura',
    blocks: [
      { ex: 'lat_pulldown', sets: 3, rest: 60, prev: [] },
      { ex: 'seated_cable_row', sets: 3, rest: 60, prev: [] },
      { ex: 'flat_db_press', sets: 3, rest: 60, prev: [] },
      { ex: 'seated_db_shoulder_press', sets: 3, rest: 60, prev: [] },
      { superset: true, rounds: 3, rest: 60, items: [
        { ex: 'cable_pushdown', prev: [] },
        { ex: 'barbell_curl', prev: [] },
      ] },
    ],
  },
  C: {
    title: 'Core diário', subtitle: 'Reabilitação · 10–15 min',
    blocks: [
      { ex: 'diaphragmatic_breathing', sets: 3, rest: 30, prev: [] },
      { ex: 'glute_bridge_breathing', sets: 3, rest: 45, prev: [] },
      { ex: 'dead_bug_adapted', sets: 3, rest: 45, prev: [] },
      { ex: 'bear_hold', sets: 3, rest: 45, prev: [] },
    ],
  },
};

// A e B alternam (3 a 4x na semana); o core (C) é diário: antes do treino ou em casa.
let ROT = ['A', 'B'], EXTRA = 'C'; // o editor de treinos pode mudar

// Semana: 0=dom ... 6=sáb. Seg, qua e sex = força (A/B alternando); demais dias = core.
const DEFAULT_SCHEDULE = { 1: 'A', 3: 'B', 5: 'A', 0: 'C', 2: 'C', 4: 'C', 6: 'C' };

// Cuidados da série (aparecem num cartão da tela inicial)
const CUIDADOS = {
  regra: 'Nunca prender a respiração durante o esforço. Solte o ar na fase de mais força (subir, empurrar, puxar) levando o abdômen para dentro.',
  evitar: [
    ['Abdominais tradicionais', 'supra (crunch), infra com as duas pernas juntas e abdominal bicicleta.'],
    ['Rotação de tronco com carga ou velocidade', 'russian twist e lenhador na polia pesado.'],
    ['Prancha frontal no chão', 'troque por prancha inclinada (mãos no banco ou na parede) ou prancha lateral com joelhos apoiados.'],
    ['Alto impacto', 'saltos, polichinelo ou corrida intensa se sentir peso na pelve ou escape de urina.'],
  ],
  alerta: 'Se aparecer um abaulamento em forma de “canoa” ou “cone” no meio da barriga, reduza a carga ou a amplitude na hora. Vale também uma avaliação com fisioterapeuta pélvico.',
};

// =====================================================================
//  Músculos trabalhados por exercício (1 = principal, 0.5 = auxiliar)
// =====================================================================
const MUSCLES = {
  chest: 'Peito', shoulders: 'Ombros', biceps: 'Bíceps', triceps: 'Tríceps', abs: 'Abdômen (core)',
  lats: 'Dorsais', upperback: 'Trapézio / meio das costas', lowerback: 'Lombar',
  glutes: 'Glúteos', quads: 'Quadríceps', hamstrings: 'Posterior de coxa', calves: 'Panturrilha',
};
const MG = {
  diaphragmatic_breathing: { abs: 1 },
  glute_bridge_breathing: { glutes: 1, abs: .5, hamstrings: .5 },
  dead_bug_adapted: { abs: 1 },
  bear_hold: { abs: 1, shoulders: .5, quads: .5 },
  goblet_squat: { quads: 1, glutes: 1, abs: .5 },
  leg_press_45: { quads: 1, glutes: .5 },
  seated_leg_extension: { quads: 1 },
  lying_leg_curl: { hamstrings: 1 },
  standing_calf_raise: { calves: 1 },
  lat_pulldown: { lats: 1, biceps: .5, upperback: .5 },
  seated_cable_row: { upperback: 1, lats: .5, biceps: .5 },
  flat_db_press: { chest: 1, shoulders: .5, triceps: .5 },
  seated_db_shoulder_press: { shoulders: 1, triceps: .5 },
  cable_pushdown: { triceps: 1 },
  barbell_curl: { biceps: 1 },
};
