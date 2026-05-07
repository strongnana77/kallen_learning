// ===== 不规则变化完整数据库 =====
// 包含：不规则名词复数、不规则动词过去式、不规则动词过去分词

// ===== 1. 不规则名词复数 =====
const IRREGULAR_NOUNS = [
    // 元音变化类
    { singular: 'man', plural: 'men', cn: '男人', category: '元音变化' },
    { singular: 'woman', plural: 'women', cn: '女人', category: '元音变化' },
    { singular: 'foot', plural: 'feet', cn: '脚', category: '元音变化' },
    { singular: 'tooth', plural: 'teeth', cn: '牙齿', category: '元音变化' },
    { singular: 'goose', plural: 'geese', cn: '鹅', category: '元音变化' },
    { singular: 'mouse', plural: 'mice', cn: '老鼠', category: '元音变化' },
    { singular: 'louse', plural: 'lice', cn: '虱子', category: '元音变化' },
    // 单复数同形
    { singular: 'sheep', plural: 'sheep', cn: '绵羊', category: '单复同形' },
    { singular: 'fish', plural: 'fish', cn: '鱼', category: '单复同形' },
    { singular: 'deer', plural: 'deer', cn: '鹿', category: '单复同形' },
    { singular: 'aircraft', plural: 'aircraft', cn: '飞机', category: '单复同形' },
    { singular: 'Chinese', plural: 'Chinese', cn: '中国人', category: '单复同形' },
    { singular: 'Japanese', plural: 'Japanese', cn: '日本人', category: '单复同形' },
    // -en / -ren 结尾
    { singular: 'child', plural: 'children', cn: '孩子', category: '-ren结尾' },
    { singular: 'ox', plural: 'oxen', cn: '公牛', category: '-en结尾' },
    // 特殊变化
    { singular: 'person', plural: 'people', cn: '人', category: '特殊变化' },
    { singular: 'policeman', plural: 'policemen', cn: '警察', category: '复合词变化' },
    { singular: 'policewoman', plural: 'policewomen', cn: '女警察', category: '复合词变化' },
    { singular: 'fireman', plural: 'firemen', cn: '消防员', category: '复合词变化' },
    { singular: 'postman', plural: 'postmen', cn: '邮递员', category: '复合词变化' },
    { singular: 'snowman', plural: 'snowmen', cn: '雪人', category: '复合词变化' },
    // f/fe → ves (也算半不规则)
    { singular: 'knife', plural: 'knives', cn: '刀', category: 'f/fe→ves' },
    { singular: 'wife', plural: 'wives', cn: '妻子', category: 'f/fe→ves' },
    { singular: 'life', plural: 'lives', cn: '生命', category: 'f/fe→ves' },
    { singular: 'leaf', plural: 'leaves', cn: '树叶', category: 'f/fe→ves' },
    { singular: 'thief', plural: 'thieves', cn: '小偷', category: 'f/fe→ves' },
    { singular: 'wolf', plural: 'wolves', cn: '狼', category: 'f/fe→ves' },
    { singular: 'half', plural: 'halves', cn: '一半', category: 'f/fe→ves' },
    { singular: 'shelf', plural: 'shelves', cn: '架子', category: 'f/fe→ves' },
    { singular: 'loaf', plural: 'loaves', cn: '一条(面包)', category: 'f/fe→ves' },
    { singular: 'calf', plural: 'calves', cn: '小牛', category: 'f/fe→ves' },
    { singular: 'scarf', plural: 'scarves', cn: '围巾', category: 'f/fe→ves' }
];

// ===== 2. 不规则动词（过去式 + 过去分词）=====
const IRREGULAR_VERBS = [
    // AAA型（原形=过去式=过去分词）
    { base: 'cut', past: 'cut', pp: 'cut', cn: '切', category: 'AAA型' },
    { base: 'put', past: 'put', pp: 'put', cn: '放', category: 'AAA型' },
    { base: 'let', past: 'let', pp: 'let', cn: '让', category: 'AAA型' },
    { base: 'shut', past: 'shut', pp: 'shut', cn: '关闭', category: 'AAA型' },
    { base: 'hurt', past: 'hurt', pp: 'hurt', cn: '伤害', category: 'AAA型' },
    { base: 'set', past: 'set', pp: 'set', cn: '设置', category: 'AAA型' },
    { base: 'hit', past: 'hit', pp: 'hit', cn: '打', category: 'AAA型' },
    { base: 'read', past: 'read', pp: 'read', cn: '读(发音变)', category: 'AAA型' },

    // ABB型（过去式=过去分词）
    { base: 'have', past: 'had', pp: 'had', cn: '有/吃', category: 'ABB型' },
    { base: 'make', past: 'made', pp: 'made', cn: '制作', category: 'ABB型' },
    { base: 'find', past: 'found', pp: 'found', cn: '找到', category: 'ABB型' },
    { base: 'get', past: 'got', pp: 'got', cn: '得到', category: 'ABB型' },
    { base: 'sit', past: 'sat', pp: 'sat', cn: '坐', category: 'ABB型' },
    { base: 'stand', past: 'stood', pp: 'stood', cn: '站', category: 'ABB型' },
    { base: 'lose', past: 'lost', pp: 'lost', cn: '丢失', category: 'ABB型' },
    { base: 'win', past: 'won', pp: 'won', cn: '赢', category: 'ABB型' },
    { base: 'tell', past: 'told', pp: 'told', cn: '告诉', category: 'ABB型' },
    { base: 'sell', past: 'sold', pp: 'sold', cn: '卖', category: 'ABB型' },
    { base: 'say', past: 'said', pp: 'said', cn: '说', category: 'ABB型' },
    { base: 'pay', past: 'paid', pp: 'paid', cn: '付钱', category: 'ABB型' },
    { base: 'send', past: 'sent', pp: 'sent', cn: '发送', category: 'ABB型' },
    { base: 'spend', past: 'spent', pp: 'spent', cn: '花费', category: 'ABB型' },
    { base: 'build', past: 'built', pp: 'built', cn: '建造', category: 'ABB型' },
    { base: 'lend', past: 'lent', pp: 'lent', cn: '借出', category: 'ABB型' },
    { base: 'leave', past: 'left', pp: 'left', cn: '离开', category: 'ABB型' },
    { base: 'feel', past: 'felt', pp: 'felt', cn: '感觉', category: 'ABB型' },
    { base: 'keep', past: 'kept', pp: 'kept', cn: '保持', category: 'ABB型' },
    { base: 'sleep', past: 'slept', pp: 'slept', cn: '睡觉', category: 'ABB型' },
    { base: 'sweep', past: 'swept', pp: 'swept', cn: '扫', category: 'ABB型' },
    { base: 'mean', past: 'meant', pp: 'meant', cn: '意思是', category: 'ABB型' },
    { base: 'meet', past: 'met', pp: 'met', cn: '遇见', category: 'ABB型' },
    { base: 'feed', past: 'fed', pp: 'fed', cn: '喂', category: 'ABB型' },
    { base: 'lead', past: 'led', pp: 'led', cn: '带领', category: 'ABB型' },
    { base: 'hold', past: 'held', pp: 'held', cn: '握住', category: 'ABB型' },
    { base: 'hear', past: 'heard', pp: 'heard', cn: '听见', category: 'ABB型' },
    { base: 'learn', past: 'learnt', pp: 'learnt', cn: '学习', category: 'ABB型' },
    { base: 'burn', past: 'burnt', pp: 'burnt', cn: '燃烧', category: 'ABB型' },
    { base: 'teach', past: 'taught', pp: 'taught', cn: '教', category: 'ABB型' },
    { base: 'catch', past: 'caught', pp: 'caught', cn: '抓住', category: 'ABB型' },
    { base: 'buy', past: 'bought', pp: 'bought', cn: '买', category: 'ABB型' },
    { base: 'bring', past: 'brought', pp: 'brought', cn: '带来', category: 'ABB型' },
    { base: 'think', past: 'thought', pp: 'thought', cn: '想', category: 'ABB型' },
    { base: 'fight', past: 'fought', pp: 'fought', cn: '打架', category: 'ABB型' },
    { base: 'dig', past: 'dug', pp: 'dug', cn: '挖', category: 'ABB型' },
    { base: 'hang', past: 'hung', pp: 'hung', cn: '挂', category: 'ABB型' },
    { base: 'shine', past: 'shone', pp: 'shone', cn: '照耀', category: 'ABB型' },
    { base: 'understand', past: 'understood', pp: 'understood', cn: '理解', category: 'ABB型' },

    // ABC型（三种形式都不同）
    { base: 'go', past: 'went', pp: 'gone', cn: '去', category: 'ABC型' },
    { base: 'do', past: 'did', pp: 'done', cn: '做', category: 'ABC型' },
    { base: 'see', past: 'saw', pp: 'seen', cn: '看见', category: 'ABC型' },
    { base: 'give', past: 'gave', pp: 'given', cn: '给', category: 'ABC型' },
    { base: 'take', past: 'took', pp: 'taken', cn: '拿', category: 'ABC型' },
    { base: 'eat', past: 'ate', pp: 'eaten', cn: '吃', category: 'ABC型' },
    { base: 'write', past: 'wrote', pp: 'written', cn: '写', category: 'ABC型' },
    { base: 'ride', past: 'rode', pp: 'ridden', cn: '骑', category: 'ABC型' },
    { base: 'drive', past: 'drove', pp: 'driven', cn: '开车', category: 'ABC型' },
    { base: 'speak', past: 'spoke', pp: 'spoken', cn: '说(语言)', category: 'ABC型' },
    { base: 'break', past: 'broke', pp: 'broken', cn: '打破', category: 'ABC型' },
    { base: 'choose', past: 'chose', pp: 'chosen', cn: '选择', category: 'ABC型' },
    { base: 'wake', past: 'woke', pp: 'woken', cn: '醒来', category: 'ABC型' },
    { base: 'freeze', past: 'froze', pp: 'frozen', cn: '冻', category: 'ABC型' },
    { base: 'steal', past: 'stole', pp: 'stolen', cn: '偷', category: 'ABC型' },
    { base: 'fly', past: 'flew', pp: 'flown', cn: '飞', category: 'ABC型' },
    { base: 'grow', past: 'grew', pp: 'grown', cn: '生长', category: 'ABC型' },
    { base: 'know', past: 'knew', pp: 'known', cn: '知道', category: 'ABC型' },
    { base: 'throw', past: 'threw', pp: 'thrown', cn: '扔', category: 'ABC型' },
    { base: 'blow', past: 'blew', pp: 'blown', cn: '吹', category: 'ABC型' },
    { base: 'draw', past: 'drew', pp: 'drawn', cn: '画', category: 'ABC型' },
    { base: 'show', past: 'showed', pp: 'shown', cn: '展示', category: 'ABC型' },
    { base: 'begin', past: 'began', pp: 'begun', cn: '开始', category: 'ABC型' },
    { base: 'drink', past: 'drank', pp: 'drunk', cn: '喝', category: 'ABC型' },
    { base: 'swim', past: 'swam', pp: 'swum', cn: '游泳', category: 'ABC型' },
    { base: 'ring', past: 'rang', pp: 'rung', cn: '响/打电话', category: 'ABC型' },
    { base: 'sing', past: 'sang', pp: 'sung', cn: '唱', category: 'ABC型' },
    { base: 'run', past: 'ran', pp: 'run', cn: '跑', category: 'ABC型' },
    { base: 'come', past: 'came', pp: 'come', cn: '来', category: 'ABC型' },
    { base: 'become', past: 'became', pp: 'become', cn: '变成', category: 'ABC型' },
    { base: 'fall', past: 'fell', pp: 'fallen', cn: '落下', category: 'ABC型' },
    { base: 'forget', past: 'forgot', pp: 'forgotten', cn: '忘记', category: 'ABC型' },
    { base: 'hide', past: 'hid', pp: 'hidden', cn: '藏', category: 'ABC型' },
    { base: 'lie', past: 'lay', pp: 'lain', cn: '躺', category: 'ABC型' },
    { base: 'wear', past: 'wore', pp: 'worn', cn: '穿', category: 'ABC型' },
    { base: 'be', past: 'was/were', pp: 'been', cn: '是', category: 'ABC型' }
];


// ===== 基于不规则变化自动生成的练习题 =====

// 生成名词复数练习题
function generateNounQuestions() {
    const questions = [];
    IRREGULAR_NOUNS.forEach((noun, i) => {
        // 题型1: 选择正确的复数形式
        const wrongOptions = generateWrongPlurals(noun);
        questions.push({
            id: `irr_n_${i}_1`,
            question: `"${noun.singular}"（${noun.cn}）的复数形式是？`,
            options: shuffleArray([noun.plural, ...wrongOptions]).slice(0, 4),
            correct: -1, // will be set after shuffle
            explanation: `${noun.singular} → ${noun.plural}（${noun.category}）`,
            category: 'grammar',
            unit: 'grammar_special',
            topic: '名词单复数（含不规则）'
        });
        // Fix correct index after shuffle
        const q = questions[questions.length - 1];
        q.correct = q.options.indexOf(noun.plural);

        // 题型2: 填空题
        questions.push({
            id: `irr_n_${i}_2`,
            question: `I can see three _____ over there. (${noun.singular} - ${noun.cn})`,
            options: shuffleArray([noun.plural, noun.singular + 's', noun.singular + 'es', noun.singular]).slice(0, 4),
            correct: -1,
            explanation: `${noun.singular}的复数是${noun.plural}，属于${noun.category}。`,
            category: 'grammar',
            unit: 'grammar_special',
            topic: '名词单复数（含不规则）'
        });
        const q2 = questions[questions.length - 1];
        q2.correct = q2.options.indexOf(noun.plural);
    });
    return questions;
}

// 生成动词过去式练习题
function generatePastTenseQuestions() {
    const questions = [];
    IRREGULAR_VERBS.forEach((verb, i) => {
        // 题型1: 选择正确的过去式
        const wrongPasts = generateWrongPasts(verb);
        questions.push({
            id: `irr_vp_${i}_1`,
            question: `"${verb.base}"（${verb.cn}）的过去式是？`,
            options: shuffleArray([verb.past, ...wrongPasts]).slice(0, 4),
            correct: -1,
            explanation: `${verb.base} → ${verb.past} → ${verb.pp}（${verb.category}）`,
            category: 'grammar',
            unit: 'grammar_special',
            topic: '动词过去式不规则变化'
        });
        const q = questions[questions.length - 1];
        q.correct = q.options.indexOf(verb.past);

        // 题型2: 句子填空
        const sentence = generatePastSentence(verb);
        questions.push({
            id: `irr_vp_${i}_2`,
            question: sentence.question,
            options: shuffleArray([verb.past, verb.base, verb.pp, verb.base + 'ed']).slice(0, 4),
            correct: -1,
            explanation: `${verb.base}的过去式是${verb.past}（不规则变化，${verb.category}）。`,
            category: 'grammar',
            unit: 'grammar_special',
            topic: '动词过去式不规则变化'
        });
        const q2 = questions[questions.length - 1];
        q2.correct = q2.options.indexOf(verb.past);
    });
    return questions;
}

// 生成现在完成时（过去分词）练习题
function generatePPQuestions() {
    const questions = [];
    IRREGULAR_VERBS.forEach((verb, i) => {
        // 题型1: 选择正确的过去分词
        const wrongPPs = generateWrongPPs(verb);
        questions.push({
            id: `irr_pp_${i}_1`,
            question: `"${verb.base}"（${verb.cn}）的过去分词是？`,
            options: shuffleArray([verb.pp, ...wrongPPs]).slice(0, 4),
            correct: -1,
            explanation: `${verb.base} → ${verb.past} → ${verb.pp}（${verb.category}）`,
            category: 'grammar',
            unit: 'grammar_special',
            topic: '现在完成时（过去分词）'
        });
        const q = questions[questions.length - 1];
        q.correct = q.options.indexOf(verb.pp);

        // 题型2: 现在完成时句子填空
        const sentence = generatePPSentence(verb);
        questions.push({
            id: `irr_pp_${i}_2`,
            question: sentence.question,
            options: shuffleArray([verb.pp, verb.past, verb.base, verb.base + 'ed']).slice(0, 4),
            correct: -1,
            explanation: `现在完成时结构: have/has + 过去分词。${verb.base}的过去分词是${verb.pp}。`,
            category: 'grammar',
            unit: 'grammar_special',
            topic: '现在完成时（过去分词）'
        });
        const q2 = questions[questions.length - 1];
        q2.correct = q2.options.indexOf(verb.pp);
    });
    return questions;
}

// ===== 辅助函数 =====
function shuffleArray(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function generateWrongPlurals(noun) {
    const wrongs = [];
    // Common wrong patterns
    wrongs.push(noun.singular + 's');
    wrongs.push(noun.singular + 'es');
    // Pick a random other irregular plural
    const others = IRREGULAR_NOUNS.filter(n => n.singular !== noun.singular);
    if (others.length > 0) {
        const rand = others[Math.floor(Math.random() * others.length)];
        wrongs.push(rand.plural);
    }
    wrongs.push(noun.singular + 'ies');
    // Remove duplicates and the correct answer
    return [...new Set(wrongs)].filter(w => w !== noun.plural).slice(0, 3);
}

function generateWrongPasts(verb) {
    const wrongs = [];
    wrongs.push(verb.base + 'ed');
    wrongs.push(verb.pp !== verb.past ? verb.pp : verb.base + 'd');
    // Pick another irregular verb's past
    const others = IRREGULAR_VERBS.filter(v => v.base !== verb.base);
    if (others.length > 0) {
        const rand = others[Math.floor(Math.random() * others.length)];
        wrongs.push(rand.past);
    }
    wrongs.push(verb.base + 'ing');
    return [...new Set(wrongs)].filter(w => w !== verb.past).slice(0, 3);
}

function generateWrongPPs(verb) {
    const wrongs = [];
    wrongs.push(verb.base + 'ed');
    wrongs.push(verb.past !== verb.pp ? verb.past : verb.base + 'd');
    const others = IRREGULAR_VERBS.filter(v => v.base !== verb.base);
    if (others.length > 0) {
        const rand = others[Math.floor(Math.random() * others.length)];
        wrongs.push(rand.pp);
    }
    wrongs.push(verb.base + 'en');
    return [...new Set(wrongs)].filter(w => w !== verb.pp).slice(0, 3);
}

function generatePastSentence(verb) {
    const templates = [
        `He _____ yesterday. (${verb.base} - ${verb.cn})`,
        `She _____ last week. (${verb.base} - ${verb.cn})`,
        `They _____ two days ago. (${verb.base} - ${verb.cn})`,
        `We _____ last summer. (${verb.base} - ${verb.cn})`,
        `I _____ this morning. (${verb.base} - ${verb.cn})`
    ];
    return { question: templates[Math.floor(Math.random() * templates.length)] };
}

function generatePPSentence(verb) {
    const templates = [
        `I have _____ before. (${verb.base} - ${verb.cn})`,
        `She has already _____. (${verb.base} - ${verb.cn})`,
        `Have you ever _____? (${verb.base} - ${verb.cn})`,
        `They have never _____. (${verb.base} - ${verb.cn})`,
        `He has just _____. (${verb.base} - ${verb.cn})`
    ];
    return { question: templates[Math.floor(Math.random() * templates.length)] };
}

// ===== 初始化生成题目 =====
// 这些会在页面加载时生成
let IRREGULAR_NOUN_QUESTIONS = [];
let IRREGULAR_PAST_QUESTIONS = [];
let IRREGULAR_PP_QUESTIONS = [];

function initIrregularQuestions() {
    IRREGULAR_NOUN_QUESTIONS = generateNounQuestions();
    IRREGULAR_PAST_QUESTIONS = generatePastTenseQuestions();
    IRREGULAR_PP_QUESTIONS = generatePPQuestions();
}

// Auto-init on load
initIrregularQuestions();
