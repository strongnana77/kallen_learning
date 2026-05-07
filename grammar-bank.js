// ===== 小学英语语法专项题库 =====
// 涵盖小学阶段所有核心语法知识点

const GRAMMAR_TOPICS = [
    {
        id: 'noun_plural',
        name: '名词单复数（含不规则）',
        icon: '📦',
        description: '名词变复数的规则与不规则变化',
        rules: [
            '一般加 -s: book→books, cat→cats',
            '以s/x/ch/sh结尾加 -es: bus→buses, box→boxes',
            '以辅音+y结尾，变y为i加 -es: city→cities, baby→babies',
            '以f/fe结尾，变f/fe为v加 -es: knife→knives, leaf→leaves',
            '不规则: man→men, woman→women, child→children, foot→feet, tooth→teeth, mouse→mice, sheep→sheep, fish→fish'
        ]
    },
    {
        id: 'noun_plural_irregular',
        name: '不规则名词复数专项',
        icon: '🔀',
        description: '所有不规则名词复数变化（动态生成题目）',
        rules: [
            '元音变化: man→men, woman→women, foot→feet, tooth→teeth, goose→geese, mouse→mice',
            '单复同形: sheep, fish, deer, Chinese, Japanese',
            '-ren/-en结尾: child→children, ox→oxen',
            '特殊: person→people',
            '复合词: policeman→policemen, snowman→snowmen',
            'f/fe→ves: knife→knives, wife→wives, leaf→leaves, thief→thieves, wolf→wolves'
        ],
        dynamic: true
    },
    {
        id: 'be_verbs',
        name: 'be动词用法',
        icon: '🔗',
        description: 'am/is/are/was/were的正确使用',
        rules: [
            'I + am (was)',
            'He/She/It/单数 + is (was)',
            'We/You/They/复数 + are (were)',
            '缩写: I\'m, He\'s, They\'re, isn\'t, aren\'t, wasn\'t, weren\'t'
        ]
    },
    {
        id: 'third_person',
        name: '第三人称单数',
        icon: '👤',
        description: '一般现在时中第三人称单数动词变化',
        rules: [
            '一般加 -s: like→likes, play→plays',
            '以s/x/ch/sh/o结尾加 -es: go→goes, watch→watches, wash→washes',
            '以辅音+y结尾，变y为i加 -es: study→studies, fly→flies',
            '特殊: have→has',
            '适用于: he, she, it, 人名, the boy 等第三人称单数主语'
        ]
    },
    {
        id: 'past_irregular',
        name: '动词过去式不规则变化',
        icon: '⏪',
        description: '常见不规则动词的过去式',
        rules: [
            'go→went, come→came, see→saw, do→did',
            'have→had, make→made, take→took, give→gave',
            'eat→ate, drink→drank, run→ran, swim→swam',
            'write→wrote, read→read, speak→spoke, think→thought',
            'buy→bought, bring→brought, teach→taught, catch→caught',
            'get→got, sit→sat, stand→stood, find→found, lose→lost'
        ]
    },
    {
        id: 'past_irregular_full',
        name: '不规则动词过去式专项',
        icon: '⏮️',
        description: '全部不规则动词过去式（80+动词，动态生成）',
        rules: [
            'AAA型(三形同): cut-cut-cut, put-put-put, hit-hit-hit, read-read-read',
            'ABB型(后两同): have-had-had, make-made-made, buy-bought-bought, teach-taught-taught',
            'ABC型(三形异): go-went-gone, see-saw-seen, eat-ate-eaten, write-wrote-written'
        ],
        dynamic: true
    },
    {
        id: 'present_perfect_pp',
        name: '现在完成时过去分词专项',
        icon: '✅',
        description: '全部不规则动词过去分词（用于现在完成时，动态生成）',
        rules: [
            '现在完成时 = have/has + 过去分词(pp)',
            'AAA型: cut-cut-cut, put-put-put, hurt-hurt-hurt',
            'ABB型: make-made-made, buy-bought-bought, think-thought-thought',
            'ABC型: go-went-gone, see-saw-seen, write-wrote-written, eat-ate-eaten'
        ],
        dynamic: true
    },
    {
        id: 'possessive',
        name: '物主代词',
        icon: '🏷️',
        description: '形容词性物主代词与名词性物主代词',
        rules: [
            '形容词性（后接名词）: my, your, his, her, its, our, their',
            '名词性（独立使用）: mine, yours, his, hers, its, ours, theirs',
            '形容词性 + 名词 = 名词性: my book = mine',
            'Whose is this? It\'s mine. / It\'s my book.'
        ]
    },
    {
        id: 'there_be',
        name: 'There be句型',
        icon: '📍',
        description: 'There is/are的用法与就近原则',
        rules: [
            'There is + 单数/不可数名词',
            'There are + 复数名词',
            '就近原则: There is a book and two pens on the desk.',
            '就近原则: There are two pens and a book on the desk.',
            '否定: There isn\'t / There aren\'t',
            '疑问: Is there...? / Are there...?'
        ]
    },
    {
        id: 'some_any',
        name: 'some/any用法',
        icon: '🔢',
        description: 'some和any在不同句型中的使用',
        rules: [
            'some — 用于肯定句: I have some apples.',
            'any — 用于否定句和疑问句: I don\'t have any apples. / Do you have any apples?',
            '例外: 表示请求或建议的疑问句用some: Would you like some tea?',
            'some/any + 可数名词复数 或 不可数名词'
        ]
    },
    {
        id: 'a_an',
        name: 'a/an区别',
        icon: '🅰️',
        description: '不定冠词a和an的使用规则',
        rules: [
            'a — 用在辅音音素开头的单词前: a book, a cat, a university',
            'an — 用在元音音素开头的单词前: an apple, an egg, an hour',
            '注意看发音不看字母: a useful book (u发/juː/), an honest boy (h不发音)',
            '常见: an umbrella, an orange, a European country'
        ]
    },
    {
        id: 'prepositions',
        name: '介词搭配',
        icon: '📐',
        description: '时间介词和地点介词的正确使用',
        rules: [
            '时间 in: in the morning/afternoon/evening, in January, in 2024, in summer',
            '时间 on: on Monday, on May 1st, on a rainy day, on the weekend',
            '时间 at: at 8 o\'clock, at night, at noon, at Christmas',
            '地点 in: in the room, in China, in a city',
            '地点 on: on the desk, on the wall, on the left',
            '地点 at: at home, at school, at the bus stop'
        ]
    },
    {
        id: 'four_tenses',
        name: '四大时态区分',
        icon: '⏰',
        description: '一般现在时、现在进行时、一般过去时、一般将来时的区分',
        rules: [
            '一般现在时: 习惯/事实, I go to school every day. He likes music.',
            '现在进行时: 正在做, I am reading now. She is cooking.',
            '一般过去时: 过去的事, I went to the park yesterday. She ate an apple.',
            '一般将来时: 将要做, I will go tomorrow. / I am going to visit my grandma.',
            '标志词: always/usually/every day → 一般现在; now/look/listen → 进行时; yesterday/last/ago → 过去时; tomorrow/next/will → 将来时'
        ]
    }
];


const GRAMMAR_EXERCISES = {
    // ===== 名词单复数 =====
    noun_plural: [
        { id: 'np1', question: 'There are three _____ in the classroom. (child)', options: ['childs', 'children', 'childrens', 'child'], correct: 1, explanation: 'child的复数是不规则变化：child → children' },
        { id: 'np2', question: 'I can see two _____ over there. (man)', options: ['mans', 'man', 'men', 'mens'], correct: 2, explanation: 'man的复数是不规则变化：man → men' },
        { id: 'np3', question: 'She has two small _____. (foot)', options: ['foots', 'feet', 'feets', 'foot'], correct: 1, explanation: 'foot的复数是不规则变化：foot → feet' },
        { id: 'np4', question: 'The _____ are playing in the garden. (baby)', options: ['babys', 'babyes', 'babies', 'baby'], correct: 2, explanation: '以辅音字母+y结尾，变y为i加-es：baby → babies' },
        { id: 'np5', question: 'Please put the _____ on the table. (knife)', options: ['knifes', 'knives', 'knifs', 'knivees'], correct: 1, explanation: '以fe结尾，变fe为v加-es：knife → knives' },
        { id: 'np6', question: 'There are many _____ in the lake. (fish)', options: ['fishs', 'fishes', 'fish', 'fishies'], correct: 2, explanation: 'fish的复数通常不变：fish → fish（表示种类时可用fishes）' },
        { id: 'np7', question: 'I need to brush my _____. (tooth)', options: ['tooths', 'teeth', 'toothes', 'teeths'], correct: 1, explanation: 'tooth的复数是不规则变化：tooth → teeth' },
        { id: 'np8', question: 'The _____ are eating grass. (sheep)', options: ['sheeps', 'sheepes', 'sheep', 'sheepies'], correct: 2, explanation: 'sheep的复数不变：sheep → sheep' },
        { id: 'np9', question: 'There are five _____ on the shelf. (box)', options: ['boxs', 'boxes', 'boxies', 'box'], correct: 1, explanation: '以x结尾加-es：box → boxes' },
        { id: 'np10', question: 'The _____ are falling from the trees. (leaf)', options: ['leafs', 'leaves', 'leafes', 'leavs'], correct: 1, explanation: '以f结尾，变f为v加-es：leaf → leaves' },
        { id: 'np11', question: 'I saw three _____ in the field. (mouse)', options: ['mouses', 'mice', 'mousies', 'mices'], correct: 1, explanation: 'mouse的复数是不规则变化：mouse → mice' },
        { id: 'np12', question: 'The two _____ are talking. (woman)', options: ['womans', 'womens', 'women', 'womanes'], correct: 2, explanation: 'woman的复数是不规则变化：woman → women' }
    ],

    // ===== be动词 =====
    be_verbs: [
        { id: 'be1', question: 'I _____ a student.', options: ['am', 'is', 'are', 'be'], correct: 0, explanation: '第一人称I搭配am。' },
        { id: 'be2', question: 'She _____ my best friend.', options: ['am', 'is', 'are', 'be'], correct: 1, explanation: '第三人称单数She搭配is。' },
        { id: 'be3', question: 'They _____ from China.', options: ['am', 'is', 'are', 'be'], correct: 2, explanation: '复数主语They搭配are。' },
        { id: 'be4', question: 'The cat _____ on the sofa.', options: ['am', 'is', 'are', 'were'], correct: 1, explanation: '单数名词The cat搭配is。' },
        { id: 'be5', question: 'Tom and Jerry _____ good friends.', options: ['am', 'is', 'are', 'was'], correct: 2, explanation: '两个人(复数)搭配are。' },
        { id: 'be6', question: 'I _____ at home yesterday.', options: ['am', 'is', 'was', 'were'], correct: 2, explanation: 'I的过去式搭配was。yesterday表示过去。' },
        { id: 'be7', question: 'The children _____ in the park last Sunday.', options: ['are', 'is', 'was', 'were'], correct: 3, explanation: '复数主语children的过去式搭配were。' },
        { id: 'be8', question: 'There _____ a book on the desk.', options: ['am', 'is', 'are', 'be'], correct: 1, explanation: 'There be句型，a book是单数，用is。' },
        { id: 'be9', question: '_____ you happy today?', options: ['Am', 'Is', 'Are', 'Be'], correct: 2, explanation: '主语you搭配are，疑问句Are提前。' },
        { id: 'be10', question: 'He _____ not at school this morning.', options: ['am', 'is', 'are', 'was'], correct: 3, explanation: 'this morning暗示已过去，He搭配was。' },
        { id: 'be11', question: 'My parents _____ teachers.', options: ['am', 'is', 'are', 'was'], correct: 2, explanation: '复数主语parents搭配are。' },
        { id: 'be12', question: 'It _____ rainy yesterday, but today it _____ sunny.', options: ['was / is', 'is / was', 'were / are', 'was / was'], correct: 0, explanation: 'yesterday用was（过去），today用is（现在）。' }
    ],

    // ===== 第三人称单数 =====
    third_person: [
        { id: 'tp1', question: 'She _____ to school every day. (go)', options: ['go', 'goes', 'gos', 'going'], correct: 1, explanation: '以o结尾的动词，第三人称单数加-es：go → goes' },
        { id: 'tp2', question: 'He _____ English very much. (like)', options: ['like', 'likes', 'liking', 'liked'], correct: 1, explanation: '一般动词第三人称单数加-s：like → likes' },
        { id: 'tp3', question: 'My sister _____ TV every evening. (watch)', options: ['watch', 'watchs', 'watches', 'watching'], correct: 2, explanation: '以ch结尾的动词，第三人称单数加-es：watch → watches' },
        { id: 'tp4', question: 'Tom _____ a big breakfast every morning. (have)', options: ['have', 'haves', 'has', 'having'], correct: 2, explanation: 'have的第三人称单数是特殊变化：have → has' },
        { id: 'tp5', question: 'The bird _____ beautifully. (sing)', options: ['sing', 'sings', 'singes', 'singing'], correct: 1, explanation: '一般动词第三人称单数加-s：sing → sings' },
        { id: 'tp6', question: 'Lucy _____ her homework after dinner. (do)', options: ['do', 'dos', 'does', 'doing'], correct: 2, explanation: '以o结尾的动词，第三人称单数加-es：do → does' },
        { id: 'tp7', question: 'He _____ hard every day. (study)', options: ['study', 'studys', 'studies', 'studying'], correct: 2, explanation: '以辅音+y结尾，变y为i加-es：study → studies' },
        { id: 'tp8', question: 'My mother _____ delicious food. (cook)', options: ['cook', 'cooks', 'cookes', 'cooking'], correct: 1, explanation: '一般动词第三人称单数加-s：cook → cooks' },
        { id: 'tp9', question: 'The dog _____ very fast. (run)', options: ['run', 'runs', 'runing', 'runnes'], correct: 1, explanation: '一般动词第三人称单数加-s：run → runs' },
        { id: 'tp10', question: 'She _____ her face every morning. (wash)', options: ['wash', 'washs', 'washes', 'washing'], correct: 2, explanation: '以sh结尾的动词，第三人称单数加-es：wash → washes' },
        { id: 'tp11', question: 'It often _____ in spring. (rain)', options: ['rain', 'rains', 'raines', 'raining'], correct: 1, explanation: 'It作主语是第三人称单数，rain加-s。' },
        { id: 'tp12', question: 'My father _____ to work by car. (drive)', options: ['drive', 'drives', 'drived', 'driving'], correct: 1, explanation: '一般动词第三人称单数加-s：drive → drives' }
    ],

    // ===== 动词过去式不规则 =====
    past_irregular: [
        { id: 'pi1', question: 'I _____ to the park yesterday. (go)', options: ['goed', 'went', 'gone', 'going'], correct: 1, explanation: 'go的过去式是went（不规则变化）。' },
        { id: 'pi2', question: 'She _____ a beautiful bird in the tree. (see)', options: ['seed', 'seen', 'saw', 'seeing'], correct: 2, explanation: 'see的过去式是saw（不规则变化）。' },
        { id: 'pi3', question: 'We _____ lunch at 12 o\'clock. (have)', options: ['haved', 'has', 'had', 'having'], correct: 2, explanation: 'have的过去式是had（不规则变化）。' },
        { id: 'pi4', question: 'He _____ a letter to his friend last week. (write)', options: ['writed', 'written', 'wrote', 'writing'], correct: 2, explanation: 'write的过去式是wrote（不规则变化）。' },
        { id: 'pi5', question: 'They _____ a cake for Mum\'s birthday. (make)', options: ['maked', 'making', 'made', 'makes'], correct: 2, explanation: 'make的过去式是made（不规则变化）。' },
        { id: 'pi6', question: 'I _____ milk for breakfast this morning. (drink)', options: ['drinked', 'drunk', 'drank', 'drinking'], correct: 2, explanation: 'drink的过去式是drank（不规则变化）。' },
        { id: 'pi7', question: 'She _____ a new dress yesterday. (buy)', options: ['buyed', 'bought', 'buys', 'buying'], correct: 1, explanation: 'buy的过去式是bought（不规则变化）。' },
        { id: 'pi8', question: 'The children _____ in the river last summer. (swim)', options: ['swimed', 'swimmed', 'swam', 'swimming'], correct: 2, explanation: 'swim的过去式是swam（不规则变化）。' },
        { id: 'pi9', question: 'He _____ me a present. (give)', options: ['gived', 'given', 'gave', 'giving'], correct: 2, explanation: 'give的过去式是gave（不规则变化）。' },
        { id: 'pi10', question: 'I _____ my keys this morning. (lose)', options: ['losed', 'lost', 'losted', 'losing'], correct: 1, explanation: 'lose的过去式是lost（不规则变化）。' },
        { id: 'pi11', question: 'She _____ English to us last year. (teach)', options: ['teached', 'taught', 'teaching', 'teaches'], correct: 1, explanation: 'teach的过去式是taught（不规则变化）。' },
        { id: 'pi12', question: 'We _____ a good time at the party. (have)', options: ['haved', 'has', 'had', 'having'], correct: 2, explanation: 'have的过去式是had。have a good time = 玩得开心。' }
    ],

    // ===== 物主代词 =====
    possessive: [
        { id: 'po1', question: 'This is _____ book. (I)', options: ['I', 'me', 'my', 'mine'], correct: 2, explanation: '后面有名词book，用形容词性物主代词my。' },
        { id: 'po2', question: 'The red bag is _____. (she)', options: ['she', 'her', 'hers', 'herself'], correct: 2, explanation: '独立使用（后面没有名词），用名词性物主代词hers。' },
        { id: 'po3', question: 'Is this _____ pen? (you)', options: ['you', 'your', 'yours', 'yourself'], correct: 1, explanation: '后面有名词pen，用形容词性物主代词your。' },
        { id: 'po4', question: 'Those shoes are _____. (they)', options: ['they', 'their', 'theirs', 'them'], correct: 2, explanation: '独立使用，用名词性物主代词theirs。' },
        { id: 'po5', question: '_____ classroom is very big. (we)', options: ['We', 'Us', 'Our', 'Ours'], correct: 2, explanation: '后面有名词classroom，用形容词性物主代词Our。' },
        { id: 'po6', question: 'The cat is washing _____ face. (it)', options: ['it', 'its', 'it\'s', 'itself'], correct: 1, explanation: '后面有名词face，用形容词性物主代词its。注意its没有撇号。' },
        { id: 'po7', question: 'This bike is mine. That one is _____. (he)', options: ['he', 'him', 'his', 'himself'], correct: 2, explanation: '独立使用，用名词性物主代词his。（his既是形容词性也是名词性）' },
        { id: 'po8', question: 'Whose pencil is this? It\'s _____. (I)', options: ['I', 'me', 'my', 'mine'], correct: 3, explanation: '回答Whose问题，独立使用，用名词性物主代词mine。' },
        { id: 'po9', question: '_____ name is Tom. (he)', options: ['He', 'Him', 'His', 'Himself'], correct: 2, explanation: '后面有名词name，用形容词性物主代词His。' },
        { id: 'po10', question: 'Are these books _____? (you)', options: ['you', 'your', 'yours', 'yourself'], correct: 2, explanation: '独立使用（后面没有名词），用名词性物主代词yours。' }
    ],

    // ===== There be =====
    there_be: [
        { id: 'tb1', question: 'There _____ a cat under the table.', options: ['is', 'are', 'has', 'have'], correct: 0, explanation: 'a cat是单数，用There is。' },
        { id: 'tb2', question: 'There _____ some books on the shelf.', options: ['is', 'are', 'has', 'have'], correct: 1, explanation: 'books是复数，用There are。' },
        { id: 'tb3', question: 'There _____ a pen and two rulers in the box.', options: ['is', 'are', 'has', 'have'], correct: 0, explanation: '就近原则：最近的名词a pen是单数，用is。' },
        { id: 'tb4', question: 'There _____ two dogs and a cat in the garden.', options: ['is', 'are', 'has', 'have'], correct: 1, explanation: '就近原则：最近的名词two dogs是复数，用are。' },
        { id: 'tb5', question: '_____ there any milk in the fridge?', options: ['Is', 'Are', 'Has', 'Do'], correct: 0, explanation: 'milk是不可数名词，用Is there。' },
        { id: 'tb6', question: 'There _____ some water in the glass.', options: ['is', 'are', 'has', 'have'], correct: 0, explanation: 'water是不可数名词，用There is。' },
        { id: 'tb7', question: 'There _____ any apples on the tree.', options: ['is', 'are', 'isn\'t', 'aren\'t'], correct: 3, explanation: 'apples是复数，否定句用aren\'t。any用于否定句。' },
        { id: 'tb8', question: '_____ there any students in the classroom?', options: ['Is', 'Are', 'Was', 'Do'], correct: 1, explanation: 'students是复数，疑问句用Are there。' },
        { id: 'tb9', question: 'There _____ a lot of people in the park.', options: ['is', 'are', 'has', 'have'], correct: 1, explanation: 'people是复数名词，用There are。' },
        { id: 'tb10', question: 'There _____ nothing in the bag.', options: ['is', 'are', 'has', 'have'], correct: 0, explanation: 'nothing是单数概念，用There is。' }
    ],

    // ===== some/any =====
    some_any: [
        { id: 'sa1', question: 'I have _____ friends in this school.', options: ['some', 'any', 'a', 'an'], correct: 0, explanation: '肯定句中用some。' },
        { id: 'sa2', question: 'Do you have _____ brothers or sisters?', options: ['some', 'any', 'a', 'the'], correct: 1, explanation: '一般疑问句中用any。' },
        { id: 'sa3', question: 'There isn\'t _____ juice in the bottle.', options: ['some', 'any', 'a', 'the'], correct: 1, explanation: '否定句中用any。' },
        { id: 'sa4', question: 'Would you like _____ tea?', options: ['some', 'any', 'a', 'the'], correct: 0, explanation: '表示请求或邀请的疑问句用some。Would you like...是邀请。' },
        { id: 'sa5', question: 'She bought _____ new clothes yesterday.', options: ['some', 'any', 'a', 'an'], correct: 0, explanation: '肯定句中用some。' },
        { id: 'sa6', question: 'I can\'t find _____ pencils in my bag.', options: ['some', 'any', 'a', 'the'], correct: 1, explanation: '否定句(can\'t)中用any。' },
        { id: 'sa7', question: 'Can I have _____ water, please?', options: ['some', 'any', 'a', 'the'], correct: 0, explanation: '表示请求的疑问句用some。Can I have...是请求。' },
        { id: 'sa8', question: 'There are _____ flowers in the garden.', options: ['some', 'any', 'a', 'an'], correct: 0, explanation: '肯定句中用some。' },
        { id: 'sa9', question: 'He doesn\'t have _____ homework today.', options: ['some', 'any', 'a', 'the'], correct: 1, explanation: '否定句(doesn\'t)中用any。' },
        { id: 'sa10', question: 'Are there _____ eggs in the fridge?', options: ['some', 'any', 'a', 'an'], correct: 1, explanation: '一般疑问句中用any。' }
    ],

    // ===== a/an =====
    a_an: [
        { id: 'aa1', question: 'She is _____ honest girl.', options: ['a', 'an', 'the', '/'], correct: 1, explanation: 'honest的h不发音，以元音音素/ɒ/开头，用an。' },
        { id: 'aa2', question: 'He is _____ university student.', options: ['a', 'an', 'the', '/'], correct: 0, explanation: 'university以/juː/开头，是辅音音素，用a。' },
        { id: 'aa3', question: 'I want _____ apple.', options: ['a', 'an', 'the', '/'], correct: 1, explanation: 'apple以元音音素/æ/开头，用an。' },
        { id: 'aa4', question: 'There is _____ umbrella on the floor.', options: ['a', 'an', 'the', '/'], correct: 1, explanation: 'umbrella以元音音素/ʌ/开头，用an。' },
        { id: 'aa5', question: 'He waited for _____ hour.', options: ['a', 'an', 'the', '/'], correct: 1, explanation: 'hour的h不发音，以元音音素/aʊ/开头，用an。' },
        { id: 'aa6', question: 'She has _____ European friend.', options: ['a', 'an', 'the', '/'], correct: 0, explanation: 'European以/jʊ/开头，是辅音音素，用a。' },
        { id: 'aa7', question: 'I saw _____ orange cat in the garden.', options: ['a', 'an', 'the', '/'], correct: 1, explanation: 'orange以元音音素/ɒ/开头，用an。' },
        { id: 'aa8', question: 'He is _____ useful person.', options: ['a', 'an', 'the', '/'], correct: 0, explanation: 'useful以/juː/开头，是辅音音素，用a。' },
        { id: 'aa9', question: 'I need _____ egg for the cake.', options: ['a', 'an', 'the', '/'], correct: 1, explanation: 'egg以元音音素/e/开头，用an。' },
        { id: 'aa10', question: 'She plays _____ piano every day.', options: ['a', 'an', 'the', '/'], correct: 2, explanation: '乐器前用the：play the piano。' }
    ],

    // ===== 介词搭配 =====
    prepositions: [
        { id: 'pr1', question: 'I get up _____ 7 o\'clock every morning.', options: ['in', 'on', 'at', 'to'], correct: 2, explanation: '具体时刻前用at：at 7 o\'clock。' },
        { id: 'pr2', question: 'We have a meeting _____ Monday.', options: ['in', 'on', 'at', 'to'], correct: 1, explanation: '星期几前用on：on Monday。' },
        { id: 'pr3', question: 'It is very cold _____ winter.', options: ['in', 'on', 'at', 'to'], correct: 0, explanation: '季节前用in：in winter。' },
        { id: 'pr4', question: 'I like to read _____ the evening.', options: ['in', 'on', 'at', 'to'], correct: 0, explanation: '一天中的时段用in：in the evening。' },
        { id: 'pr5', question: 'The book is _____ the desk.', options: ['in', 'on', 'at', 'under'], correct: 1, explanation: '在桌面上用on：on the desk。' },
        { id: 'pr6', question: 'My birthday is _____ May 5th.', options: ['in', 'on', 'at', 'to'], correct: 1, explanation: '具体日期前用on：on May 5th。' },
        { id: 'pr7', question: 'She was born _____ 2012.', options: ['in', 'on', 'at', 'to'], correct: 0, explanation: '年份前用in：in 2012。' },
        { id: 'pr8', question: 'We don\'t go to school _____ night.', options: ['in', 'on', 'at', 'to'], correct: 2, explanation: 'at night是固定搭配。' },
        { id: 'pr9', question: 'The cat is hiding _____ the bed.', options: ['in', 'on', 'at', 'under'], correct: 3, explanation: '在床下面用under：under the bed。' },
        { id: 'pr10', question: 'I arrived _____ school at 8 am.', options: ['in', 'on', 'at', 'to'], correct: 2, explanation: 'at school是固定搭配，表示在学校。' },
        { id: 'pr11', question: 'There are many trees _____ the park.', options: ['in', 'on', 'at', 'to'], correct: 0, explanation: '在公园里面用in：in the park。' },
        { id: 'pr12', question: 'We have no classes _____ Sunday.', options: ['in', 'on', 'at', 'to'], correct: 1, explanation: '星期几前用on：on Sunday。' }
    ],

    // ===== 四大时态 =====
    four_tenses: [
        { id: 'ft1', question: 'Look! The children _____ in the playground.', options: ['play', 'plays', 'are playing', 'played'], correct: 2, explanation: 'Look!是现在进行时的标志词，表示正在发生。' },
        { id: 'ft2', question: 'She _____ to school every day.', options: ['walk', 'walks', 'is walking', 'walked'], correct: 1, explanation: 'every day是一般现在时标志词，She是第三人称单数加-s。' },
        { id: 'ft3', question: 'We _____ a film last night.', options: ['watch', 'watches', 'are watching', 'watched'], correct: 3, explanation: 'last night是一般过去时标志词。' },
        { id: 'ft4', question: 'I _____ visit my grandma tomorrow.', options: ['will', 'am', 'was', 'did'], correct: 0, explanation: 'tomorrow是一般将来时标志词，用will + 动词原形。' },
        { id: 'ft5', question: 'Listen! Someone _____ at the door.', options: ['knocks', 'knocked', 'is knocking', 'will knock'], correct: 2, explanation: 'Listen!是现在进行时标志词。' },
        { id: 'ft6', question: 'He usually _____ breakfast at 7:30.', options: ['eat', 'eats', 'is eating', 'ate'], correct: 1, explanation: 'usually是一般现在时标志词，He是第三人称单数。' },
        { id: 'ft7', question: 'They _____ to Beijing next week.', options: ['go', 'goes', 'went', 'are going to go'], correct: 3, explanation: 'next week是将来时标志词，用be going to + 动词原形。' },
        { id: 'ft8', question: 'I _____ my homework two hours ago.', options: ['finish', 'finishes', 'finished', 'am finishing'], correct: 2, explanation: 'ago是一般过去时标志词。' },
        { id: 'ft9', question: 'She _____ English every morning.', options: ['read', 'reads', 'is reading', 'reading'], correct: 1, explanation: 'every morning是一般现在时标志词，She第三人称单数。' },
        { id: 'ft10', question: 'Be quiet! The baby _____.', options: ['sleeps', 'slept', 'is sleeping', 'will sleep'], correct: 2, explanation: 'Be quiet!暗示此刻正在发生，用现在进行时。' },
        { id: 'ft11', question: 'We _____ have a sports meeting next Friday.', options: ['are', 'were', 'will', 'did'], correct: 2, explanation: 'next Friday是将来时标志词，用will。' },
        { id: 'ft12', question: 'My father _____ home late yesterday.', options: ['come', 'comes', 'came', 'is coming'], correct: 2, explanation: 'yesterday是一般过去时标志词，come的过去式是came。' }
    ]
};
