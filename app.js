// ===== Super Minds 5 Learning App =====

const app = {
    currentPage: 'home',
    currentQuiz: null,
    currentQuestionIndex: 0,
    quizAnswers: [],
    currentFilter: 'all',

    // ===== 初始化 =====
    init() {
        this.loadProgress();
        this.bindNavigation();
        this.updateHomeStats();
        this.updateStreak();
        console.log('Super Minds 5 App initialized!');
    },

    // ===== 导航 =====
    bindNavigation() {
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const page = btn.dataset.page;
                this.navigateTo(page);
            });
        });
    },

    navigateTo(page) {
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        
        document.getElementById(`page-${page}`).classList.add('active');
        document.querySelector(`[data-page="${page}"]`).classList.add('active');
        
        this.currentPage = page;

        if (page === 'mindmap') this.showMindmap('unit5');
        if (page === 'assessment') this.renderAssessment();
        if (page === 'mistakes') this.renderMistakes();
        if (page === 'practice') this.showPracticeMenu();
        if (page === 'words') this.renderWordUnitToggle();
        if (page === 'home') this.updateHomeStats();
    },

    // ===== 本地存储 =====
    loadProgress() {
        this.progress = JSON.parse(localStorage.getItem('sm5_progress') || '{}');
        this.mistakes = JSON.parse(localStorage.getItem('sm5_mistakes') || '[]');
        this.wordProgress = JSON.parse(localStorage.getItem('sm5_words') || '{}');
        this.stats = JSON.parse(localStorage.getItem('sm5_stats') || '{"totalAnswered":0,"totalCorrect":0,"lastStudyDate":"","streakDays":0}');
    },

    saveProgress() {
        localStorage.setItem('sm5_progress', JSON.stringify(this.progress));
        localStorage.setItem('sm5_mistakes', JSON.stringify(this.mistakes));
        localStorage.setItem('sm5_words', JSON.stringify(this.wordProgress));
        localStorage.setItem('sm5_stats', JSON.stringify(this.stats));
    },

    // ===== 导出/导入进度 =====
    exportProgress() {
        const data = {
            version: '1.0',
            exportDate: new Date().toISOString(),
            progress: this.progress,
            mistakes: this.mistakes,
            wordProgress: this.wordProgress,
            stats: this.stats
        };
        const json = JSON.stringify(data, null, 2);
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `super-minds-5-progress-${new Date().toISOString().slice(0,10)}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        alert('进度已导出！请保存好下载的文件，换设备时可以导入恢复。');
    },

    importProgress(event) {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);
                if (!data.version || !data.progress) {
                    alert('文件格式不正确，请选择正确的进度文件。');
                    return;
                }

                const confirmMsg = `确认导入进度数据吗？\n\n导出时间: ${new Date(data.exportDate).toLocaleString('zh-CN')}\n已练习: ${data.stats.totalAnswered || 0} 题\n错题: ${(data.mistakes || []).length} 道\n\n注意：导入会覆盖当前设备上的所有学习记录。`;
                
                if (confirm(confirmMsg)) {
                    this.progress = data.progress || {};
                    this.mistakes = data.mistakes || [];
                    this.wordProgress = data.wordProgress || {};
                    this.stats = data.stats || { totalAnswered: 0, totalCorrect: 0, lastStudyDate: '', streakDays: 0 };
                    this.saveProgress();
                    this.updateHomeStats();
                    alert('进度导入成功！');
                }
            } catch (err) {
                alert('文件读取失败，请确认选择了正确的 JSON 文件。');
            }
        };
        reader.readAsText(file);
        // Reset input so same file can be selected again
        event.target.value = '';
    },

    updateStreak() {
        const today = new Date().toDateString();
        if (this.stats.lastStudyDate !== today) {
            const yesterday = new Date(Date.now() - 86400000).toDateString();
            if (this.stats.lastStudyDate === yesterday) {
                this.stats.streakDays++;
            } else if (this.stats.lastStudyDate !== today) {
                this.stats.streakDays = 1;
            }
            this.stats.lastStudyDate = today;
            this.saveProgress();
        }
    },

    // ===== 首页 =====
    updateHomeStats() {
        const totalPracticed = this.stats.totalAnswered || 0;
        const accuracy = totalPracticed > 0 ? Math.round((this.stats.totalCorrect / totalPracticed) * 100) : 0;
        
        document.getElementById('total-practiced').textContent = totalPracticed;
        document.getElementById('accuracy-rate').textContent = accuracy + '%';
        document.getElementById('mistake-count').textContent = this.mistakes.length;
        document.getElementById('streak-days').textContent = this.stats.streakDays || 0;

        // Render all unit cards dynamically
        const container = document.getElementById('unit-cards-container');
        if (container) {
            const unitIds = Object.keys(COURSE_DATA.units).sort();
            container.innerHTML = unitIds.map(uid => {
                const u = COURSE_DATA.units[uid];
                const progress = this.calculateUnitProgress(uid);
                return `
                    <div class="unit-card" style="border-top:4px solid ${u.color}" onclick="app.goToMindmap('${uid}')">
                        <div class="unit-icon">${u.icon}</div>
                        <h2>${u.title}</h2>
                        <p>${u.theme.substring(0, 40)}...</p>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width:${progress}%;background:${u.color}"></div>
                        </div>
                        <span class="progress-text">${progress}% 完成</span>
                    </div>
                `;
            }).join('');
        }
    },

    calculateUnitProgress(unit) {
        const uq = QUESTION_BANK[unit];
        if (!uq) return 0;
        const questions = [...(uq.vocab || []), ...(uq.grammar || []), ...(uq.reading || [])];
        if (questions.length === 0) return 0;
        const answered = questions.filter(q => this.progress[q.id]).length;
        return Math.round((answered / questions.length) * 100);
    },

    goToMindmap(unit) {
        this.navigateTo('mindmap');
        this.showMindmap(unit);
    },

    // ===== 思维导图 =====
    showMindmap(unit) {
        // Render unit toggle buttons
        const toggle = document.getElementById('mindmap-unit-toggle');
        if (toggle) {
            const unitIds = Object.keys(COURSE_DATA.units).sort();
            toggle.innerHTML = unitIds.map(uid => {
                const u = COURSE_DATA.units[uid];
                const shortName = u.title.replace(/Unit \d+: /, '');
                return `<button class="toggle-btn ${uid === unit ? 'active' : ''}" data-unit="${uid}" onclick="app.showMindmap('${uid}')">${u.icon} U${uid.replace('unit','')} ${shortName}</button>`;
            }).join('');
        }

        const data = COURSE_DATA.units[unit];
        const container = document.getElementById('mindmap-container');
        
        let html = `<div class="mindmap-tree">`;
        html += `<div class="mm-root">${data.icon} ${data.title}</div>`;
        html += `<div class="mm-branches">`;

        // Vocabulary branch
        html += `<div class="mm-branch vocab">`;
        html += `<div class="mm-branch-title">📝 ${data.vocabulary.title}</div>`;
        data.vocabulary.categories.forEach(cat => {
            html += `<div style="margin-top:10px;font-weight:600;font-size:0.9em;color:var(--unit5-color)">${cat.name}</div>`;
            html += `<ul class="mm-items">`;
            cat.words.forEach(w => {
                html += `<li><strong>${w.en}</strong> ${w.cn}</li>`;
            });
            html += `</ul>`;
        });
        html += `</div>`;

        // Grammar branches
        data.grammar.topics.forEach(topic => {
            html += `<div class="mm-branch grammar">`;
            html += `<div class="mm-branch-title">📐 ${topic.name}</div>`;
            html += `<p style="font-size:0.85em;color:var(--text-light);margin-bottom:8px">${topic.explanation}</p>`;
            html += `<ul class="mm-items">`;
            topic.rules.forEach(rule => {
                html += `<li>${rule}</li>`;
            });
            html += `</ul>`;
            html += `<div style="margin-top:10px;font-size:0.8em;color:var(--primary)">例句：</div>`;
            html += `<ul class="mm-items mm-sub">`;
            topic.examples.slice(0, 3).forEach(ex => {
                html += `<li>${ex.en}<br><span style="color:#636E72">${ex.cn}</span></li>`;
            });
            html += `</ul>`;
            html += `</div>`;
        });

        // Skills branch
        html += `<div class="mm-branch skills">`;
        html += `<div class="mm-branch-title">🎯 学习目标</div>`;
        html += `<ul class="mm-items">`;
        if (unit === 'unit5') {
            html += `<li>能用过去进行时描述过去正在发生的事</li>`;
            html += `<li>能用when/while连接两个过去的动作</li>`;
            html += `<li>能描述人物外貌特征</li>`;
            html += `<li>能理解和讲述侦探故事</li>`;
            html += `<li>能用犯罪相关词汇进行交流</li>`;
        } else {
            html += `<li>能用现在完成时谈论经历</li>`;
            html += `<li>能正确使用ever/never/yet/already/just</li>`;
            html += `<li>能区分现在完成时和一般过去时</li>`;
            html += `<li>能谈论电影和娱乐活动</li>`;
            html += `<li>能写简单的电影/表演评论</li>`;
        }
        html += `</ul>`;
        html += `</div>`;

        html += `</div></div>`;
        container.innerHTML = html;
    },

    // ===== 练习系统 =====
    showPracticeMenu() {
        document.getElementById('practice-menu').style.display = 'block';
        document.getElementById('quiz-area').style.display = 'none';
        document.getElementById('quiz-result').style.display = 'none';
        this.renderUnitPracticeGrid();
        this.renderGrammarTopicsGrid();
    },

    renderUnitPracticeGrid() {
        const grid = document.getElementById('unit-practice-grid');
        if (!grid) return;
        
        const unitIds = Object.keys(COURSE_DATA.units).sort();
        grid.innerHTML = unitIds.map(uid => {
            const u = COURSE_DATA.units[uid];
            const hasVocab = QUESTION_BANK[uid] && QUESTION_BANK[uid].vocab && QUESTION_BANK[uid].vocab.length > 0;
            const hasGrammar = QUESTION_BANK[uid] && QUESTION_BANK[uid].grammar && QUESTION_BANK[uid].grammar.length > 0;
            let html = '';
            if (hasVocab) {
                html += `<div class="practice-card" onclick="app.startPractice('vocab','${uid}')">
                    <span class="practice-icon">${u.icon}</span>
                    <h4>${u.title.replace('Unit ','U')} 词汇</h4>
                    <p>${QUESTION_BANK[uid].vocab.length}题</p>
                </div>`;
            }
            if (hasGrammar) {
                html += `<div class="practice-card" onclick="app.startPractice('grammar','${uid}')">
                    <span class="practice-icon">📐</span>
                    <h4>${u.title.replace('Unit ','U')} 语法</h4>
                    <p>${QUESTION_BANK[uid].grammar.length}题</p>
                </div>`;
            }
            return html;
        }).join('');
    },

    renderGrammarTopicsGrid() {
        const grid = document.getElementById('grammar-topics-grid');
        if (!grid) return;
        
        grid.innerHTML = GRAMMAR_TOPICS.map(topic => {
            let count;
            if (topic.id === 'noun_plural_irregular') {
                count = IRREGULAR_NOUNS.length * 2;
            } else if (topic.id === 'past_irregular_full') {
                count = IRREGULAR_VERBS.length * 2;
            } else if (topic.id === 'present_perfect_pp') {
                count = IRREGULAR_VERBS.length * 2;
            } else {
                const exercises = GRAMMAR_EXERCISES[topic.id] || [];
                count = exercises.length;
            }
            return `
                <div class="grammar-topic-card" onclick="app.startGrammarTopic('${topic.id}')">
                    <span class="grammar-topic-icon">${topic.icon}</span>
                    <div class="grammar-topic-info">
                        <h4>${topic.name}</h4>
                        <p>${topic.description}</p>
                    </div>
                    <span class="grammar-topic-badge">${count}题</span>
                </div>
            `;
        }).join('');
    },

    startGrammarTopic(topicId) {
        let exercises = [];
        
        // Check for dynamic topics (from irregular-data.js)
        if (topicId === 'noun_plural_irregular') {
            exercises = this.shuffle([...IRREGULAR_NOUN_QUESTIONS]).slice(0, 15);
        } else if (topicId === 'past_irregular_full') {
            exercises = this.shuffle([...IRREGULAR_PAST_QUESTIONS]).slice(0, 15);
        } else if (topicId === 'present_perfect_pp') {
            exercises = this.shuffle([...IRREGULAR_PP_QUESTIONS]).slice(0, 15);
        } else {
            exercises = GRAMMAR_EXERCISES[topicId] ? [...GRAMMAR_EXERCISES[topicId]] : [];
        }

        if (!exercises || exercises.length === 0) {
            alert('暂无此专项的练习题目');
            return;
        }

        const topic = GRAMMAR_TOPICS.find(t => t.id === topicId);
        const questions = this.shuffle(exercises).slice(0, 15).map(q => ({
            ...q,
            category: q.category || 'grammar',
            unit: q.unit || 'grammar_special',
            topic: q.topic || (topic ? topic.name : topicId)
        }));

        this.currentQuiz = {
            type: 'grammar_topic',
            unit: topicId,
            questions,
            startTime: Date.now()
        };
        this.currentQuestionIndex = 0;
        this.quizAnswers = [];

        document.getElementById('practice-menu').style.display = 'none';
        document.getElementById('quiz-area').style.display = 'block';
        document.getElementById('quiz-result').style.display = 'none';
        document.getElementById('quiz-type').textContent = topic ? topic.name : '语法专项';

        this.renderQuestion();
    },

    startPractice(type, unit) {
        let questions = [];
        
        if (type === 'all' && unit === 'mixed') {
            // Full comprehensive assessment - mix everything from all units
            Object.keys(QUESTION_BANK).forEach(uid => {
                const uq = QUESTION_BANK[uid];
                if (uq.vocab) questions.push(...uq.vocab);
                if (uq.grammar) questions.push(...uq.grammar);
                if (uq.reading) questions.push(...uq.reading);
            });
            // Also add some grammar special questions
            Object.values(GRAMMAR_EXERCISES).forEach(exList => {
                questions.push(...this.shuffle([...exList]).slice(0, 2));
            });
            questions = this.shuffle(questions).slice(0, 20);
        } else if (unit === 'mixed') {
            if (type === 'grammar') {
                // Mix all unit grammar + grammar topics
                Object.keys(QUESTION_BANK).forEach(uid => {
                    const uq = QUESTION_BANK[uid];
                    if (uq.grammar) questions.push(...uq.grammar);
                });
                Object.values(GRAMMAR_EXERCISES).forEach(exList => {
                    questions.push(...this.shuffle([...exList]).slice(0, 2));
                });
                questions = this.shuffle(questions).slice(0, 15);
            } else if (type === 'vocab') {
                Object.keys(QUESTION_BANK).forEach(uid => {
                    const uq = QUESTION_BANK[uid];
                    if (uq[type]) questions.push(...uq[type]);
                });
                questions = this.shuffle(questions).slice(0, 15);
            } else {
                Object.keys(QUESTION_BANK).forEach(uid => {
                    const uq = QUESTION_BANK[uid];
                    if (uq[type]) questions.push(...uq[type]);
                });
            }
        } else {
            const uq = QUESTION_BANK[unit];
            if (uq && uq[type]) questions = uq[type];
        }

        if (!questions || questions.length === 0) {
            alert('暂无此类型的练习题目');
            return;
        }

        // Shuffle and pick questions
        const maxQ = type === 'all' ? 20 : 12;
        questions = this.shuffle([...questions]).slice(0, maxQ);

        // Ensure questions have required fields
        questions = questions.map(q => ({
            ...q,
            category: q.category || type,
            unit: q.unit || unit
        }));

        this.currentQuiz = {
            type,
            unit,
            questions,
            startTime: Date.now()
        };
        this.currentQuestionIndex = 0;
        this.quizAnswers = [];

        document.getElementById('practice-menu').style.display = 'none';
        document.getElementById('quiz-area').style.display = 'block';
        document.getElementById('quiz-result').style.display = 'none';

        const typeNames = { vocab: '词汇练习', grammar: '语法练习', reading: '阅读理解', all: '综合评估' };
        const unitLabel = unit === 'mixed' ? '综合' : (COURSE_DATA.units[unit] ? COURSE_DATA.units[unit].title : unit);
        document.getElementById('quiz-type').textContent = `${unitLabel} ${typeNames[type] || type}`;

        this.renderQuestion();
    },

    renderQuestion() {
        const quiz = this.currentQuiz;
        const q = quiz.questions[this.currentQuestionIndex];
        const total = quiz.questions.length;

        document.getElementById('quiz-progress').textContent = `${this.currentQuestionIndex + 1}/${total}`;
        document.getElementById('quiz-question').innerHTML = q.question.replace(/\n/g, '<br>');
        
        const optionsHtml = q.options.map((opt, i) => {
            const letter = String.fromCharCode(65 + i);
            return `<button class="option-btn" onclick="app.selectAnswer(${i})" data-index="${i}">
                <span class="option-letter">${letter}</span>
                <span>${opt}</span>
            </button>`;
        }).join('');

        document.getElementById('quiz-options').innerHTML = optionsHtml;
        document.getElementById('quiz-feedback').style.display = 'none';
        document.getElementById('btn-next').style.display = 'none';
    },

    selectAnswer(index) {
        const q = this.currentQuiz.questions[this.currentQuestionIndex];
        const isCorrect = index === q.correct;

        // Disable all buttons
        document.querySelectorAll('.option-btn').forEach(btn => {
            btn.classList.add('disabled');
            const btnIndex = parseInt(btn.dataset.index);
            if (btnIndex === q.correct) btn.classList.add('correct');
            if (btnIndex === index && !isCorrect) btn.classList.add('wrong');
        });

        // Show feedback
        const feedback = document.getElementById('quiz-feedback');
        feedback.style.display = 'block';
        feedback.className = `quiz-feedback ${isCorrect ? 'correct' : 'wrong'}`;
        
        if (isCorrect) {
            feedback.innerHTML = `✅ 正确！${q.explanation}`;
        } else {
            feedback.innerHTML = `❌ 错误。正确答案是 <strong>${q.options[q.correct]}</strong>。<br>${q.explanation}`;
            // Add to mistakes
            this.addMistake(q, index);
        }

        // Record answer
        this.quizAnswers.push({ questionId: q.id, correct: isCorrect, selected: index });
        
        // Update progress
        if (!this.progress[q.id]) this.progress[q.id] = { attempts: 0, correct: 0 };
        this.progress[q.id].attempts++;
        if (isCorrect) this.progress[q.id].correct++;
        
        this.stats.totalAnswered++;
        if (isCorrect) this.stats.totalCorrect++;
        this.saveProgress();

        // Show next button
        document.getElementById('btn-next').style.display = 'inline-block';
    },

    nextQuestion() {
        this.currentQuestionIndex++;
        if (this.currentQuestionIndex >= this.currentQuiz.questions.length) {
            this.showQuizResult();
        } else {
            this.renderQuestion();
        }
    },

    showQuizResult() {
        document.getElementById('quiz-area').style.display = 'none';
        const resultDiv = document.getElementById('quiz-result');
        resultDiv.style.display = 'block';

        const correct = this.quizAnswers.filter(a => a.correct).length;
        const total = this.quizAnswers.length;
        const percentage = Math.round((correct / total) * 100);
        
        let scoreClass, message;
        if (percentage >= 90) { scoreClass = 'excellent'; message = '🎉 太棒了！你已经很好地掌握了这部分内容！'; }
        else if (percentage >= 70) { scoreClass = 'good'; message = '👍 不错！继续加油，还有一些小地方需要巩固。'; }
        else if (percentage >= 50) { scoreClass = 'fair'; message = '💪 还需要多练习，建议复习错题本中的内容。'; }
        else { scoreClass = 'poor'; message = '📖 建议先回顾思维导图中的知识点，再来练习。'; }

        resultDiv.innerHTML = `
            <h2>练习完成！</h2>
            <div class="result-score ${scoreClass}">${percentage}%</div>
            <p class="result-message">${message}</p>
            <div class="result-details">
                <div class="result-detail">
                    <div class="result-detail-num" style="color:var(--success)">${correct}</div>
                    <div class="result-detail-label">正确</div>
                </div>
                <div class="result-detail">
                    <div class="result-detail-num" style="color:var(--danger)">${total - correct}</div>
                    <div class="result-detail-label">错误</div>
                </div>
                <div class="result-detail">
                    <div class="result-detail-num" style="color:var(--primary)">${Math.round((Date.now() - this.currentQuiz.startTime) / 1000)}s</div>
                    <div class="result-detail-label">用时</div>
                </div>
            </div>
            <div class="result-actions">
                <button class="btn-primary" onclick="app.showPracticeMenu()">继续练习</button>
                ${total - correct > 0 ? '<button class="btn-secondary" onclick="app.reviewMistakes()">复习错题</button>' : ''}
            </div>
        `;
    },

    quitPractice() {
        if (confirm('确定要退出当前练习吗？')) {
            this.showPracticeMenu();
        }
    },

    // ===== 错题本 =====
    addMistake(question, selectedIndex) {
        const existing = this.mistakes.find(m => m.id === question.id);
        if (existing) {
            existing.count++;
            existing.lastDate = new Date().toLocaleDateString('zh-CN');
            existing.lastSelected = selectedIndex;
        } else {
            this.mistakes.push({
                id: question.id,
                question: question.question,
                options: question.options,
                correct: question.correct,
                explanation: question.explanation,
                category: question.category,
                unit: question.unit,
                topic: question.topic || '',
                selected: selectedIndex,
                lastSelected: selectedIndex,
                count: 1,
                lastDate: new Date().toLocaleDateString('zh-CN'),
                reviewed: false
            });
        }
        this.saveProgress();
    },

    renderMistakes() {
        const list = document.getElementById('mistakes-list');
        let filtered = [...this.mistakes];

        if (this.currentFilter !== 'all') {
            filtered = filtered.filter(m => m.unit === this.currentFilter || m.category === this.currentFilter);
        }

        if (filtered.length === 0) {
            list.innerHTML = '<p class="empty-state">还没有错题记录，继续加油！🎉</p>';
            return;
        }

        // Sort by count (most mistakes first)
        filtered.sort((a, b) => b.count - a.count);

        list.innerHTML = filtered.map(m => `
            <div class="mistake-card ${m.reviewed ? 'reviewed' : ''}">
                <div class="mistake-header">
                    <div class="mistake-tags">
                        <span class="mistake-tag ${m.unit}">${m.unit === 'unit5' ? 'Unit 5' : 'Unit 6'}</span>
                        <span class="mistake-tag ${m.category}">${m.category === 'vocab' ? '词汇' : m.category === 'grammar' ? '语法' : '阅读'}</span>
                        ${m.count > 1 ? `<span class="mistake-count-badge">错${m.count}次</span>` : ''}
                    </div>
                    <span class="mistake-date">${m.lastDate}</span>
                </div>
                <div class="mistake-question">${m.question.replace(/\n/g, ' ')}</div>
                <div class="mistake-answer">
                    <span class="mistake-wrong">✗ ${m.options[m.lastSelected]}</span>
                    <span class="mistake-correct">✓ ${m.options[m.correct]}</span>
                </div>
                <div class="mistake-explanation">💡 ${m.explanation}</div>
            </div>
        `).join('');
    },

    filterMistakes(filter) {
        this.currentFilter = filter;
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        document.querySelector(`[data-filter="${filter}"]`).classList.add('active');
        this.renderMistakes();
    },

    reviewMistakes() {
        if (this.mistakes.length === 0) {
            alert('错题本是空的，继续保持！');
            return;
        }

        // Create a quiz from mistakes
        const questions = this.mistakes.map(m => ({
            id: m.id,
            question: m.question,
            options: m.options,
            correct: m.correct,
            explanation: m.explanation,
            category: m.category,
            unit: m.unit,
            topic: m.topic
        }));

        this.navigateTo('practice');
        
        this.currentQuiz = {
            type: 'review',
            unit: 'mixed',
            questions: this.shuffle([...questions]).slice(0, 10),
            startTime: Date.now()
        };
        this.currentQuestionIndex = 0;
        this.quizAnswers = [];

        document.getElementById('practice-menu').style.display = 'none';
        document.getElementById('quiz-area').style.display = 'block';
        document.getElementById('quiz-result').style.display = 'none';
        document.getElementById('quiz-type').textContent = '📕 错题复习';

        this.renderQuestion();
    },

    clearMistakes() {
        if (confirm('确定要清空所有错题记录吗？此操作不可恢复。')) {
            this.mistakes = [];
            this.saveProgress();
            this.renderMistakes();
        }
    },

    // ===== 评估系统 =====
    renderAssessment() {
        this.renderUnitSkills('unit5');
        this.renderUnitSkills('unit6');
        this.renderGrammarAssessment();
        this.renderWeakAreas();
        this.renderRecommendations();
    },

    renderGrammarAssessment() {
        // Add grammar topics assessment after unit skills
        let grammarHtml = '<div class="assessment-unit"><h3>🎓 语法专项掌握情况</h3><div class="skill-bars">';
        
        GRAMMAR_TOPICS.forEach(topic => {
            const exercises = GRAMMAR_EXERCISES[topic.id] || [];
            if (exercises.length === 0) return;
            
            const answered = exercises.filter(q => this.progress[q.id]);
            const correct = exercises.filter(q => this.progress[q.id] && this.progress[q.id].correct > 0);
            const percentage = answered.length > 0 ? Math.round((correct.length / exercises.length) * 100) : 0;
            
            let levelClass, statusText, statusClass;
            if (percentage >= 80) { levelClass = 'high'; statusText = '掌握'; statusClass = 'mastered'; }
            else if (percentage >= 50) { levelClass = 'medium'; statusText = '学习中'; statusClass = 'learning'; }
            else { levelClass = 'low'; statusText = '薄弱'; statusClass = 'weak'; }

            grammarHtml += `
                <div class="skill-row">
                    <span class="skill-name">${topic.icon} ${topic.name.split('（')[0]}</span>
                    <div class="skill-bar-bg">
                        <div class="skill-bar-fill ${levelClass}" style="width:${Math.max(percentage, 5)}%">${percentage}%</div>
                    </div>
                    <span class="skill-status ${statusClass}">${statusText}</span>
                </div>
            `;
        });

        grammarHtml += '</div></div>';
        
        // Insert after unit6 skills
        const unit6Section = document.querySelector('.assessment-unit:nth-child(2)');
        if (unit6Section) {
            unit6Section.insertAdjacentHTML('afterend', grammarHtml);
        }
    },

    renderUnitSkills(unit) {
        const container = document.getElementById(`${unit}-skills`);
        const questions = QUESTION_BANK[unit];
        
        const skills = [
            { name: '词汇', key: 'vocab' },
            { name: '语法', key: 'grammar' },
            { name: '阅读', key: 'reading' }
        ];

        container.innerHTML = skills.map(skill => {
            const qs = questions[skill.key] || [];
            if (qs.length === 0) return '';
            
            const answered = qs.filter(q => this.progress[q.id]);
            const correct = qs.filter(q => this.progress[q.id] && this.progress[q.id].correct > 0);
            const percentage = answered.length > 0 ? Math.round((correct.length / qs.length) * 100) : 0;
            
            let levelClass, statusText;
            if (percentage >= 80) { levelClass = 'high'; statusText = '掌握'; }
            else if (percentage >= 50) { levelClass = 'medium'; statusText = '学习中'; }
            else { levelClass = 'low'; statusText = '薄弱'; }

            const statusClass = percentage >= 80 ? 'mastered' : percentage >= 50 ? 'learning' : 'weak';

            return `
                <div class="skill-row">
                    <span class="skill-name">${skill.name}</span>
                    <div class="skill-bar-bg">
                        <div class="skill-bar-fill ${levelClass}" style="width:${Math.max(percentage, 5)}%">${percentage}%</div>
                    </div>
                    <span class="skill-status ${statusClass}">${statusText}</span>
                </div>
            `;
        }).join('');
    },

    renderWeakAreas() {
        const weakList = document.getElementById('weak-list');
        const allQuestions = [];
        Object.keys(QUESTION_BANK).forEach(uid => {
            const uq = QUESTION_BANK[uid];
            if (uq.vocab) allQuestions.push(...uq.vocab);
            if (uq.grammar) allQuestions.push(...uq.grammar);
        });

        // Find topics with low accuracy
        const topicStats = {};
        allQuestions.forEach(q => {
            const topic = q.topic || q.category;
            if (!topicStats[topic]) topicStats[topic] = { total: 0, correct: 0, unit: q.unit };
            topicStats[topic].total++;
            if (this.progress[q.id] && this.progress[q.id].correct > 0) {
                topicStats[topic].correct++;
            }
        });

        // Also include grammar special topics
        GRAMMAR_TOPICS.forEach(topic => {
            const exercises = GRAMMAR_EXERCISES[topic.id] || [];
            if (exercises.length === 0) return;
            const correct = exercises.filter(q => this.progress[q.id] && this.progress[q.id].correct > 0).length;
            topicStats[topic.name] = { total: exercises.length, correct, unit: 'grammar' };
        });

        const weakTopics = Object.entries(topicStats)
            .map(([name, stats]) => ({ name, ...stats, percentage: Math.round((stats.correct / stats.total) * 100) }))
            .filter(t => t.percentage < 70)
            .sort((a, b) => a.percentage - b.percentage)
            .slice(0, 8);

        if (weakTopics.length === 0) {
            weakList.innerHTML = '<p style="color:var(--success);text-align:center;padding:20px">🎉 目前没有明显薄弱环节，继续保持！</p>';
        } else {
            weakList.innerHTML = weakTopics.map(t => `
                <div class="weak-item">
                    <span class="weak-item-name">${t.name}</span>
                    <span class="weak-item-score">${t.percentage}%</span>
                </div>
            `).join('');
        }
    },

    renderRecommendations() {
        const content = document.getElementById('recommendation-content');
        const totalAnswered = this.stats.totalAnswered || 0;
        
        if (totalAnswered === 0) {
            content.innerHTML = '<p>开始做练习后，这里会根据你的表现给出个性化学习建议。</p>';
            return;
        }

        const accuracy = Math.round((this.stats.totalCorrect / totalAnswered) * 100);
        let recommendations = [];

        if (accuracy < 60) {
            recommendations.push('📖 建议先仔细阅读思维导图中的知识点，理解后再做练习');
            recommendations.push('🔄 每天复习错题本中的内容，加深记忆');
        } else if (accuracy < 80) {
            recommendations.push('💪 基础不错！建议针对薄弱环节进行专项训练');
            recommendations.push('📝 尝试用新学的词汇和语法造句');
        } else {
            recommendations.push('🌟 掌握得很好！可以尝试更有挑战性的阅读理解');
            recommendations.push('✍️ 试着用英语写一个小故事，运用所学的语法和词汇');
        }

        if (this.mistakes.length > 5) {
            recommendations.push('📕 错题本中有 ' + this.mistakes.length + ' 道错题，建议定期复习');
        }

        content.innerHTML = recommendations.map(r => `<p style="padding:6px 0">${r}</p>`).join('');
    },

    startTargetedPractice() {
        // Find weak areas and create targeted practice
        const weakQuestions = [];
        
        // Add questions from unit question banks
        const allQuestions = [];
        Object.keys(QUESTION_BANK).forEach(uid => {
            const uq = QUESTION_BANK[uid];
            if (uq.vocab) allQuestions.push(...uq.vocab);
            if (uq.grammar) allQuestions.push(...uq.grammar);
        });

        allQuestions.forEach(q => {
            const prog = this.progress[q.id];
            if (!prog || (prog.attempts > 0 && prog.correct / prog.attempts < 0.7)) {
                weakQuestions.push(q);
            }
        });

        // Add questions from grammar special topics
        Object.entries(GRAMMAR_EXERCISES).forEach(([topicId, exercises]) => {
            const topic = GRAMMAR_TOPICS.find(t => t.id === topicId);
            exercises.forEach(q => {
                const prog = this.progress[q.id];
                if (!prog || (prog.attempts > 0 && prog.correct / prog.attempts < 0.7)) {
                    weakQuestions.push({
                        ...q,
                        category: 'grammar',
                        unit: 'grammar_special',
                        topic: topic ? topic.name : topicId
                    });
                }
            });
        });

        if (weakQuestions.length === 0) {
            alert('🎉 太棒了！目前没有需要专项训练的内容。');
            return;
        }

        this.navigateTo('practice');
        
        this.currentQuiz = {
            type: 'targeted',
            unit: 'mixed',
            questions: this.shuffle([...weakQuestions]).slice(0, 15),
            startTime: Date.now()
        };
        this.currentQuestionIndex = 0;
        this.quizAnswers = [];

        document.getElementById('practice-menu').style.display = 'none';
        document.getElementById('quiz-area').style.display = 'block';
        document.getElementById('quiz-result').style.display = 'none';
        document.getElementById('quiz-type').textContent = '🎯 专项训练';

        this.renderQuestion();
    },

    // ===== 单词学习模块 =====
    currentWordUnit: 'unit1',
    currentWordMode: 'learn',
    flashcardIndex: 0,
    flashcardWords: [],
    spellWords: [],
    spellIndex: 0,
    matchSelected: null,
    matchPairs: [],
    matchedCount: 0,

    renderWordUnitToggle() {
        const toggle = document.getElementById('word-unit-toggle');
        if (toggle) {
            const unitIds = Object.keys(COURSE_DATA.units).sort();
            toggle.innerHTML = unitIds.map(uid => {
                const u = COURSE_DATA.units[uid];
                return `<button class="toggle-btn ${uid === this.currentWordUnit ? 'active' : ''}" data-wordunit="${uid}" onclick="app.showWordUnit('${uid}')">${u.icon} U${uid.replace('unit','')}</button>`;
            }).join('');
        }
        this.renderWordMode();
    },

    showWordUnit(unit) {
        this.currentWordUnit = unit;
        document.querySelectorAll('[data-wordunit]').forEach(b => b.classList.remove('active'));
        const btn = document.querySelector(`[data-wordunit="${unit}"]`);
        if (btn) btn.classList.add('active');
        this.renderWordMode();
    },

    setWordMode(mode) {
        this.currentWordMode = mode;
        document.querySelectorAll('.word-mode-btn').forEach(b => b.classList.remove('active'));
        document.querySelector(`[data-mode="${mode}"]`).classList.add('active');
        
        document.getElementById('word-learn-area').style.display = mode === 'learn' ? 'block' : 'none';
        document.getElementById('word-flashcard-area').style.display = mode === 'flashcard' ? 'block' : 'none';
        document.getElementById('word-spell-area').style.display = mode === 'spell' ? 'block' : 'none';
        document.getElementById('word-match-area').style.display = mode === 'match' ? 'block' : 'none';

        this.renderWordMode();
    },

    renderWordMode() {
        switch (this.currentWordMode) {
            case 'learn': this.renderWordLearn(); break;
            case 'flashcard': this.initFlashcards(); break;
            case 'spell': this.initSpellMode(); break;
            case 'match': this.initMatchMode(); break;
        }
    },

    getUnitWords(unit) {
        const data = COURSE_DATA.units[unit || this.currentWordUnit];
        let words = [];
        data.vocabulary.categories.forEach(cat => {
            cat.words.forEach(w => {
                words.push({ ...w, category: cat.name });
            });
        });
        return words;
    },

    getWordLevel(word) {
        const key = `${this.currentWordUnit}_${word.en}`;
        const prog = this.wordProgress[key];
        if (!prog) return 0;
        return prog.level || 0;
    },

    setWordLevel(word, level) {
        const key = `${this.currentWordUnit}_${word.en}`;
        if (!this.wordProgress[key]) {
            this.wordProgress[key] = { level: 0, lastReview: null, reviewCount: 0 };
        }
        this.wordProgress[key].level = level;
        this.wordProgress[key].lastReview = Date.now();
        this.wordProgress[key].reviewCount++;
        this.saveProgress();
    },

    // Learn Mode - Word List with levels
    renderWordLearn() {
        const words = this.getUnitWords();
        const container = document.getElementById('word-card-container');
        
        let newCount = 0, learningCount = 0, masteredCount = 0, reviewCount = 0;
        
        words.forEach(w => {
            const level = this.getWordLevel(w);
            if (level === 0) newCount++;
            else if (level < 3) learningCount++;
            else masteredCount++;
            
            // Check if needs review (simplified)
            const key = `${this.currentWordUnit}_${w.en}`;
            const prog = this.wordProgress[key];
            if (prog && prog.level > 0 && prog.level < 4) {
                const elapsed = Date.now() - prog.lastReview;
                const interval = WORD_LEARNING.reviewIntervals[Math.min(prog.level, 6)] * 60000;
                if (elapsed > interval) reviewCount++;
            }
        });

        document.getElementById('words-new').textContent = newCount;
        document.getElementById('words-learning').textContent = learningCount;
        document.getElementById('words-mastered').textContent = masteredCount;
        document.getElementById('words-review').textContent = reviewCount;

        container.innerHTML = words.map(w => {
            const level = this.getWordLevel(w);
            const levelInfo = WORD_LEARNING.levels[level];
            return `
                <div class="word-item" onclick="app.showWordDetail('${w.en}')">
                    <div class="word-item-left">
                        <span class="word-item-en">${w.en}</span>
                        <span class="word-item-phonetic">${w.phonetic}</span>
                        <span class="word-item-cn">${w.cn}</span>
                    </div>
                    <div class="word-level-dot" style="background:${levelInfo.color}" title="${levelInfo.name}"></div>
                </div>
            `;
        }).join('');
    },

    showWordDetail(word) {
        const words = this.getUnitWords();
        const w = words.find(x => x.en === word);
        if (!w) return;
        alert(`${w.en} ${w.phonetic}\n${w.cn}\n\n例句: ${w.example}`);
    },

    // Flashcard Mode
    initFlashcards() {
        const words = this.getUnitWords();
        // Prioritize words that need review or are new
        this.flashcardWords = this.shuffle([...words]);
        this.flashcardIndex = 0;
        this.showFlashcard();
    },

    showFlashcard() {
        if (this.flashcardIndex >= this.flashcardWords.length) {
            this.flashcardIndex = 0;
            this.flashcardWords = this.shuffle([...this.flashcardWords]);
        }

        const w = this.flashcardWords[this.flashcardIndex];
        const card = document.getElementById('flashcard');
        card.classList.remove('flipped');

        document.getElementById('fc-word').textContent = w.en;
        document.getElementById('fc-phonetic').textContent = w.phonetic;
        document.getElementById('fc-meaning').textContent = w.cn;
        document.getElementById('fc-example').textContent = w.example;
        document.getElementById('fc-progress').textContent = `${this.flashcardIndex + 1}/${this.flashcardWords.length}`;
    },

    flipCard() {
        document.getElementById('flashcard').classList.toggle('flipped');
    },

    rateWord(rating) {
        const w = this.flashcardWords[this.flashcardIndex];
        this.setWordLevel(w, Math.min(rating, 5));
        this.flashcardIndex++;
        this.showFlashcard();
        // Update learn mode stats if visible
        this.updateStreak();
    },

    // Spell Mode
    initSpellMode() {
        const words = this.getUnitWords();
        this.spellWords = this.shuffle([...words]);
        this.spellIndex = 0;
        this.showSpellWord();
    },

    showSpellWord() {
        if (this.spellIndex >= this.spellWords.length) {
            this.spellIndex = 0;
            this.spellWords = this.shuffle([...this.spellWords]);
        }

        const w = this.spellWords[this.spellIndex];
        document.getElementById('spell-prompt').innerHTML = `
            ${w.phonetic}
            <span class="spell-cn">${w.cn}</span>
        `;
        document.getElementById('spell-input').value = '';
        document.getElementById('spell-input').className = 'spell-input';
        document.getElementById('spell-feedback').style.display = 'none';
        document.getElementById('spell-next').style.display = 'none';
        document.getElementById('spell-input').focus();
    },

    checkSpelling() {
        const w = this.spellWords[this.spellIndex];
        const input = document.getElementById('spell-input').value.trim().toLowerCase();
        const correct = w.en.toLowerCase();
        const feedback = document.getElementById('spell-feedback');
        const inputEl = document.getElementById('spell-input');

        feedback.style.display = 'block';

        if (input === correct) {
            feedback.className = 'spell-feedback correct';
            feedback.textContent = '✅ 正确！' + w.example;
            inputEl.className = 'spell-input correct';
            this.setWordLevel(w, Math.min(this.getWordLevel(w) + 1, 5));
        } else {
            feedback.className = 'spell-feedback wrong';
            feedback.innerHTML = `❌ 正确拼写是: <strong>${w.en}</strong><br>${w.example}`;
            inputEl.className = 'spell-input wrong';
            // Don't increase level
        }

        document.getElementById('spell-next').style.display = 'inline-block';
        this.stats.totalAnswered++;
        if (input === correct) this.stats.totalCorrect++;
        this.saveProgress();
    },

    nextSpellWord() {
        this.spellIndex++;
        this.showSpellWord();
    },

    // Match Mode
    initMatchMode() {
        const words = this.getUnitWords();
        const selected = this.shuffle([...words]).slice(0, 6);
        this.matchPairs = selected;
        this.matchSelected = null;
        this.matchedCount = 0;

        const enItems = this.shuffle(selected.map((w, i) => ({ text: w.en, index: i, type: 'en' })));
        const cnItems = this.shuffle(selected.map((w, i) => ({ text: w.cn, index: i, type: 'cn' })));

        const container = document.getElementById('match-container');
        document.getElementById('match-result').style.display = 'none';

        container.innerHTML = `
            <div class="match-column" id="match-en">
                ${enItems.map(item => `
                    <div class="match-item" data-index="${item.index}" data-type="en" onclick="app.selectMatch(this)">${item.text}</div>
                `).join('')}
            </div>
            <div class="match-column" id="match-cn">
                ${cnItems.map(item => `
                    <div class="match-item" data-index="${item.index}" data-type="cn" onclick="app.selectMatch(this)">${item.text}</div>
                `).join('')}
            </div>
        `;
    },

    selectMatch(el) {
        if (el.classList.contains('matched')) return;

        const index = parseInt(el.dataset.index);
        const type = el.dataset.type;

        if (this.matchSelected === null) {
            // First selection
            this.matchSelected = { el, index, type };
            el.classList.add('selected');
        } else {
            // Second selection
            if (this.matchSelected.type === type) {
                // Same column, switch selection
                this.matchSelected.el.classList.remove('selected');
                this.matchSelected = { el, index, type };
                el.classList.add('selected');
                return;
            }

            // Check if match
            if (this.matchSelected.index === index) {
                // Correct match!
                this.matchSelected.el.classList.remove('selected');
                this.matchSelected.el.classList.add('matched');
                el.classList.add('matched');
                this.matchedCount++;

                if (this.matchedCount === this.matchPairs.length) {
                    document.getElementById('match-result').style.display = 'block';
                    document.getElementById('match-result').innerHTML = '🎉 全部配对成功！<br><button class="btn-primary" style="margin-top:12px" onclick="app.initMatchMode()">再来一轮</button>';
                }
            } else {
                // Wrong match
                this.matchSelected.el.classList.remove('selected');
                el.classList.add('wrong-match');
                this.matchSelected.el.classList.add('wrong-match');
                const prev = this.matchSelected.el;
                setTimeout(() => {
                    el.classList.remove('wrong-match');
                    prev.classList.remove('wrong-match');
                }, 600);
            }
            this.matchSelected = null;
        }
    },

    // ===== 工具函数 =====
    shuffle(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => app.init());
