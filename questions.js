const categories = [
    { id: 'gk', name: 'General Knowledge', icon: '🧠', color: '#ff6b6b' },
    { id: 'science', name: 'Science', icon: '🔬', color: '#4ecdc4' },
    { id: 'history', name: 'History', icon: '📜', color: '#feca57' },
    { id: 'geo', name: 'Geography', icon: '🌍', color: '#54a0ff' },
    { id: 'tech', name: 'Technology', icon: '💻', color: '#ff9ff3' }
];

const quizDB = {
    gk: {
        easy: [
            { q: "What is the capital of France?", options: ["Berlin", "Madrid", "Paris", "Rome"], a: 2 },
            { q: "How many legs does a spider have?", options: ["6", "8", "4", "10"], a: 1 },
            { q: "Who painted the Mona Lisa?", options: ["Van Gogh", "Da Vinci", "Picasso", "Monet"], a: 1 },
            { q: "What is the largest mammal?", options: ["Elephant", "Blue Whale", "Giraffe", "Hippo"], a: 1 },
            { q: "Which planet is known as the Red Planet?", options: ["Mars", "Venus", "Jupiter", "Saturn"], a: 0 }
        ],
        medium: [
            { q: "Which element has the symbol 'O'?", options: ["Gold", "Oxygen", "Osmium", "Olive"], a: 1 },
            { q: "How many continents are there?", options: ["5", "6", "7", "8"], a: 2 },
            { q: "Who wrote 'Harry Potter'?", options: ["Tolkien", "J.K. Rowling", "George Martin", "Stephen King"], a: 1 },
            { q: "What is the square root of 64?", options: ["6", "7", "8", "9"], a: 2 },
            { q: "In which year did Titanic sink?", options: ["1912", "1905", "1920", "1898"], a: 0 }
        ],
        hard: [
            { q: "What is the speed of light?", options: ["300,000 km/s", "150,000 km/s", "400,000 km/s", "299,792 km/s"], a: 3 },
            { q: "Who discovered Penicillin?", options: ["Marie Curie", "Alexander Fleming", "Louis Pasteur", "Einstein"], a: 1 },
            { q: "What is the smallest country in the world?", options: ["Monaco", "Vatican City", "Malta", "San Marino"], a: 1 },
            { q: "Which gas is most abundant in the Earth's atmosphere?", options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Argon"], a: 1 },
            { q: "Who was the first person in space?", options: ["Neil Armstrong", "Yuri Gagarin", "Buzz Aldrin", "John Glenn"], a: 1 }
        ]
    },
    // Filling other categories with sample data for demonstration logic
    science: {
        easy: [
            { q: "H2O is the chemical formula for?", options: ["Salt", "Water", "Sugar", "Air"], a: 1 },
            { q: "What planet do we live on?", options: ["Mars", "Earth", "Venus", "Jupiter"], a: 1 },
            { q: "Humans breathe in?", options: ["Oxygen", "Carbon Dioxide", "Helium", "Nitrogen"], a: 0 },
            { q: "Which organ pumps blood?", options: ["Brain", "Lungs", "Heart", "Liver"], a: 2 },
            { q: "What gives plants their green color?", options: ["Chlorophyll", "Melanin", "Keratin", "Bile"], a: 0 }
        ],
        medium: [
            { q: "What is the center of an atom called?", options: ["Proton", "Nucleus", "Electron", "Neutron"], a: 1 },
            { q: "What is the hardest natural substance?", options: ["Gold", "Iron", "Diamond", "Platinum"], a: 2 },
            { q: "Which planet has rings?", options: ["Mars", "Venus", "Saturn", "Mercury"], a: 2 },
            { q: "What is the freezing point of water?", options: ["0°C", "100°C", "-10°C", "32°C"], a: 0 },
            { q: "DNA stands for?", options: ["Deoxyribonucleic Acid", "Dyno Nucleic Acid", "Dual Nature Acid", "None"], a: 0 }
        ],
        hard: [
            { q: "What is the powerhouse of the cell?", options: ["Nucleus", "Ribosome", "Mitochondria", "Lysosome"], a: 2 },
            { q: "How many bones are in the adult human body?", options: ["206", "300", "150", "250"], a: 0 },
            { q: "What is the symbol for Gold?", options: ["Ag", "Au", "Fe", "Cu"], a: 1 },
            { q: "Who developed the Theory of Relativity?", options: ["Newton", "Einstein", "Tesla", "Hawking"], a: 1 },
            { q: "What is the pH level of pure water?", options: ["5", "7", "9", "1"], a: 1 }
        ]
    }
};

// Fallback for empty categories to avoid crashes during testing
const defaultQuestions = [
    { q: "Placeholder Q1", options: ["A", "B", "C", "D"], a: 0 },
    { q: "Placeholder Q2", options: ["A", "B", "C", "D"], a: 1 },
    { q: "Placeholder Q3", options: ["A", "B", "C", "D"], a: 2 },
    { q: "Placeholder Q4", options: ["A", "B", "C", "D"], a: 3 },
    { q: "Placeholder Q5", options: ["A", "B", "C", "D"], a: 0 }
];

function getQuestions(category, difficulty) {
    if (quizDB[category] && quizDB[category][difficulty]) {
        return quizDB[category][difficulty];
    }
    // Return science easy as fallback if specific combo not found
    return quizDB['science']['easy'] || defaultQuestions;
}
