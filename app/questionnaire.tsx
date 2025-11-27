import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';

export default function QuestionnaireScreen() {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);

    const totalQuestions = 10;
    const progress = ((currentQuestion + 1) / totalQuestions) * 100;

    const ageOptions = [
        "10 - 25 ans",
        "25 - 40 ans",
        "40 - 60 ans",
        "+60 ans",
        "Ne souhaite pas répondre"
    ];

    const handleNext = () => {
        if (selectedAnswer) {
            setSelectedAnswer(null);
            setCurrentQuestion(prev => prev + 1);
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Questionnaire</Text>
                <View style={styles.progressBarContainer}>
                    <View style={[styles.progressBar, { width: `${progress}%` }]} />
                </View>
            </View>

            <View style={styles.questionContainer}>
                <Text style={styles.question}>Quel est votre âge ?</Text>

                <View style={styles.optionsContainer}>
                    {ageOptions.map((option, index) => (
                        <TouchableOpacity
                            key={index}
                            style={[
                                styles.optionButton,
                                selectedAnswer === option && styles.optionButtonSelected
                            ]}
                            onPress={() => setSelectedAnswer(option)}
                        >
                            <Text style={[
                                styles.optionText,
                                selectedAnswer === option && styles.optionTextSelected
                            ]}>
                                {option}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>

            <View style={styles.navigationContainer}>
                <TouchableOpacity
                    style={[
                        styles.nextButton,
                        !selectedAnswer && styles.nextButtonDisabled
                    ]}
                    onPress={handleNext}
                    disabled={!selectedAnswer}
                >
                    <Ionicons name="arrow-forward" size={24} color="#FFFFFF" />
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F0',
        padding: 20,
        paddingTop: 60,
    },
    header: {
        marginBottom: 40,
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
        color: '#1a1a1a',
        marginBottom: 16,
    },
    progressBarContainer: {
        height: 8,
        backgroundColor: '#E0E0E0',
        borderRadius: 4,
        overflow: 'hidden',
    },
    progressBar: {
        height: '100%',
        backgroundColor: '#2D8659',
        borderRadius: 4,
    },
    questionContainer: {
        flex: 1,
    },
    question: {
        fontSize: 22,
        fontWeight: '600',
        color: '#1a1a1a',
        marginBottom: 32,
    },
    optionsContainer: {
        gap: 12,
    },
    optionButton: {
        backgroundColor: '#FFFFFF',
        paddingVertical: 18,
        paddingHorizontal: 20,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#E0E0E0',
    },
    optionButtonSelected: {
        backgroundColor: '#2D8659',
        borderColor: '#2D8659',
    },
    optionText: {
        fontSize: 16,
        fontWeight: '500',
        color: '#1a1a1a',
        textAlign: 'center',
    },
    optionTextSelected: {
        color: '#FFFFFF',
    },
    navigationContainer: {
        alignItems: 'flex-end',
        paddingVertical: 20,
    },
    nextButton: {
        backgroundColor: '#2D8659',
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    nextButtonDisabled: {
        opacity: 0.5,
    },
});
