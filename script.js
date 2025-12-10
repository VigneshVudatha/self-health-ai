// State for selected severity
let userSelectedSeverity = null;

// Mock symptom database with possible conditions
const symptomDatabase = {
    'headache': {
        severity: 'yellow',
        conditions: [
            { name: 'Tension Headache', probability: 65 },
            { name: 'Migraine', probability: 25 },
            { name: 'Dehydration', probability: 10 }
        ],
        recommendations: [
            'Rest in a quiet, dark room',
            'Stay hydrated',
            'Take over-the-counter pain relief if needed',
            'Consult a doctor if persists beyond 48 hours'
        ]
    },
    'fever': {
        severity: 'red',
        conditions: [
            { name: 'Viral Infection', probability: 60 },
            { name: 'Bacterial Infection', probability: 30 },
            { name: 'Flu', probability: 10 }
        ],
        recommendations: [
            'Drink plenty of fluids',
            'Rest adequately',
            'Take fever-reducing medication',
            'Seek immediate medical attention if temp > 103°F'
        ]
    },
    'cough': {
        severity: 'yellow',
        conditions: [
            { name: 'Common Cold', probability: 55 },
            { name: 'Bronchitis', probability: 30 },
            { name: 'Allergies', probability: 15 }
        ],
        recommendations: [
            'Use honey and warm water',
            'Stay hydrated',
            'Use a humidifier',
            'Avoid smoking and secondhand smoke'
        ]
    },
    'stomach pain': {
        severity: 'red',
        conditions: [
            { name: 'Gastritis', probability: 50 },
            { name: 'Food Poisoning', probability: 30 },
            { name: 'Indigestion', probability: 20 }
        ],
        recommendations: [
            'Avoid heavy and spicy foods',
            'Stay hydrated',
            'Rest',
            'Seek medical attention if severe or persistent'
        ]
    },
    'body pain': {
        severity: 'yellow',
        conditions: [
            { name: 'Muscle Strain', probability: 55 },
            { name: 'Viral Infection', probability: 30 },
            { name: 'Fibromyalgia', probability: 15 }
        ],
        recommendations: [
            'Apply heat or cold therapy',
            'Take over-the-counter pain relievers',
            'Gentle stretching and rest',
            'See a doctor if pain persists beyond 7 days'
        ]
    },
    'dehydration': {
        severity: 'yellow',
        conditions: [
            { name: 'Fluid Loss', probability: 70 },
            { name: 'Electrolyte Imbalance', probability: 20 },
            { name: 'Heat Exhaustion', probability: 10 }
        ],
        recommendations: [
            'Drink water regularly throughout the day',
            'Consume electrolyte drinks or sports beverages',
            'Avoid caffeine and alcohol',
            'Seek medical help if symptoms worsen'
        ]
    },
    'weakness': {
        severity: 'yellow',
        conditions: [
            { name: 'Anemia', probability: 45 },
            { name: 'Thyroid Disorder', probability: 30 },
            { name: 'Chronic Fatigue', probability: 25 }
        ],
        recommendations: [
            'Get adequate rest and sleep',
            'Eat iron-rich foods',
            'Stay hydrated',
            'Consult a doctor for blood tests'
        ]
    },
    'vomiting': {
        severity: 'red',
        conditions: [
            { name: 'Gastroenteritis', probability: 60 },
            { name: 'Food Poisoning', probability: 25 },
            { name: 'Migraine', probability: 15 }
        ],
        recommendations: [
            'Sip clear fluids slowly',
            'Avoid solid foods initially',
            'Rest and elevate your head',
            'Seek immediate care if severe or persistent'
        ]
    },
    'joint pain': {
        severity: 'yellow',
        conditions: [
            { name: 'Arthritis', probability: 50 },
            { name: 'Strain or Sprain', probability: 35 },
            { name: 'Inflammation', probability: 15 }
        ],
        recommendations: [
            'Rest the affected joint',
            'Apply ice for first 48 hours, then heat',
            'Take anti-inflammatory medication',
            'Physical therapy if pain persists'
        ]
    },
    'back pain': {
        severity: 'yellow',
        conditions: [
            { name: 'Muscle Strain', probability: 60 },
            { name: 'Disc Herniation', probability: 25 },
            { name: 'Poor Posture', probability: 15 }
        ],
        recommendations: [
            'Maintain good posture',
            'Use heat therapy on affected area',
            'Do gentle stretching exercises',
            'See a physiotherapist if severe'
        ]
    },
    'diarrhea': {
        severity: 'yellow',
        conditions: [
            { name: 'Viral Infection', probability: 55 },
            { name: 'Food Intolerance', probability: 30 },
            { name: 'Bacterial Infection', probability: 15 }
        ],
        recommendations: [
            'Stay hydrated with electrolyte solutions',
            'Eat bland foods like rice and crackers',
            'Avoid dairy and spicy foods',
            'Consult a doctor if lasts more than 48 hours'
        ]
    },
    'skin symptoms': {
        severity: 'yellow',
        conditions: [
            { name: 'Dermatitis', probability: 50 },
            { name: 'Fungal Infection', probability: 30 },
            { name: 'Allergic Reaction', probability: 20 }
        ],
        recommendations: [
            'Keep the area clean and dry',
            'Avoid scratching affected areas',
            'Use hypoallergenic skincare products',
            'See a dermatologist for persistent symptoms'
        ]
    }
};

function setSeverity(severity) {
    userSelectedSeverity = severity;
    
    // Update button states
    document.querySelectorAll('.severity-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-severity="${severity}"]`).classList.add('active');
    
    // Update hint text
    const severityLabels = { 'low': 'Low', 'medium': 'Medium', 'high': 'High' };
    document.getElementById('selectedSeverity').textContent = severityLabels[severity];
}

function adjustSeverityLevel(baseSeverity, userSeverity) {
    const severityMap = {
        'green': 0,
        'yellow': 1,
        'red': 2
    };
    const severityLevels = ['green', 'yellow', 'red'];
    
    const baseLevel = severityMap[baseSeverity];
    const userLevel = { 'low': 0, 'medium': 1, 'high': 2 }[userSeverity];
    
    // Average the base severity with user input
    const adjustedLevel = Math.round((baseLevel + userLevel) / 2);
    return severityLevels[adjustedLevel];
}

function adjustConditions(conditions, userSeverity) {
    // Adjust probabilities based on user-selected severity
    const severityMultipliers = {
        'low': 0.7,      // Reduce probabilities for low severity
        'medium': 1.0,   // Keep as-is for medium
        'high': 1.3      // Increase probabilities for high severity
    };
    
    const multiplier = severityMultipliers[userSeverity];
    
    return conditions.map(condition => ({
        ...condition,
        probability: Math.min(Math.round(condition.probability * multiplier), 100)
    })).sort((a, b) => b.probability - a.probability);
}

function adjustRecommendations(recommendations, userSeverity) {
    const severityRecommendations = {
        'low': [
            'Monitor your symptoms',
            'Get adequate rest',
            'Stay hydrated'
        ],
        'medium': recommendations,
        'high': [
            'Seek immediate medical attention',
            'Call your doctor or local urgent care',
            ...recommendations.slice(0, 2)
        ]
    };
    
    return severityRecommendations[userSeverity];
}

function analyzeSymptoms() {
    const input = document.getElementById('symptomInput').value.toLowerCase().trim();
    
    if (!input) {
        alert('Please describe your symptoms');
        return;
    }

    if (!userSelectedSeverity) {
        alert('Please select a severity level (Low, Medium, or High)');
        return;
    }

    // Find matching symptom
    let matchedSymptom = null;
    for (let key in symptomDatabase) {
        if (input.includes(key)) {
            matchedSymptom = key;
            break;
        }
    }

    if (!matchedSymptom) {
        alert('Symptom not in database. Try: headache, fever, cough, or stomach pain');
        return;
    }

    displayResults(matchedSymptom, input);
}

function displayResults(symptomKey, userInput) {
    const data = symptomDatabase[symptomKey];
    const resultCard = document.getElementById('resultCard');
    const demoPlaceholder = document.getElementById('demoPlaceholder');

    // Update header
    document.getElementById('resultSymptom').textContent = userInput;
    
    // Adjust severity based on user selection
    const adjustedSeverity = adjustSeverityLevel(data.severity, userSelectedSeverity);
    
    // Update severity badge
    const severityBadge = document.getElementById('severityBadge');
    severityBadge.className = `severity-badge severity-${adjustedSeverity}`;
    severityBadge.textContent = getSeverityLabel(adjustedSeverity);

    // Adjust conditions based on user severity
    const adjustedConditions = adjustConditions(data.conditions, userSelectedSeverity);
    
    // Update conditions list
    const conditionsList = document.getElementById('conditionsList');
    conditionsList.innerHTML = adjustedConditions.map(condition => `
        <div class="condition-item">
            <span class="condition-name">${condition.name}</span>
            <div class="probability">
                <div class="probability-bar">
                    <div class="probability-fill" style="width: ${condition.probability}%"></div>
                </div>
                <span class="probability-text">${condition.probability}%</span>
            </div>
        </div>
    `).join('');

    // Adjust recommendations based on user severity
    const adjustedRecommendations = adjustRecommendations(data.recommendations, userSelectedSeverity);
    
    // Update recommendations
    const recommendationsList = document.getElementById('recommendationsList');
    recommendationsList.innerHTML = adjustedRecommendations.map(rec => `<li>${rec}</li>`).join('');

    // Show result card, hide placeholder
    resultCard.style.display = 'block';
    demoPlaceholder.style.display = 'none';
}

function getSeverityLabel(severity) {
    const labels = {
        'green': 'Low',
        'yellow': 'Moderate',
        'red': 'High'
    };
    return labels[severity] || 'Unknown';
}

function clearResults() {
    document.getElementById('symptomInput').value = '';
    userSelectedSeverity = null;
    document.querySelectorAll('.severity-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.getElementById('selectedSeverity').textContent = 'Not selected';
    document.getElementById('resultCard').style.display = 'none';
    document.getElementById('demoPlaceholder').style.display = 'block';
}

// Allow Enter key to trigger analysis
document.addEventListener('DOMContentLoaded', function() {
    const input = document.getElementById('symptomInput');
    input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            analyzeSymptoms();
        }
    });
});
