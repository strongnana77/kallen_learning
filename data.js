// ===== Super Minds 5 - Unit 5 & Unit 6 Knowledge Data =====
// Based on Super Minds 5 Second Edition - corrected from actual textbook OCR

const COURSE_DATA = {
    units: {}
};

// QUESTION_BANK holds all quiz questions, populated by multiple files
const QUESTION_BANK = {};

// Word learning config
const WORD_LEARNING = {
    reviewIntervals: [1, 5, 30, 720, 1440, 4320, 10080],
    levels: {
        0: { name: '未学习', color: '#DFE6E9' },
        1: { name: '初识', color: '#E17055' },
        2: { name: '模糊', color: '#FDCB6E' },
        3: { name: '熟悉', color: '#74B9FF' },
        4: { name: '掌握', color: '#00B894' },
        5: { name: '精通', color: '#6C5CE7' }
    }
};
