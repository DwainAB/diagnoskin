import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>DIAgnoSkin</Text>
                <Text style={styles.subtitle}>Votre routine skincare en 2-3min</Text>
                <TouchableOpacity
                    style={styles.button}
                    onPress={() => router.push('/questionnaire')}
                >
                    <Text style={styles.buttonText}>Commencer</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F0',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    content: {
        alignItems: 'center',
        gap: 16,
    },
    title: {
        fontSize: 42,
        fontWeight: '700',
        color: '#1a1a1a',
        marginBottom: 8,
        letterSpacing: -0.5,
    },
    subtitle: {
        fontSize: 18,
        color: '#4a4a4a',
        marginBottom: 32,
        textAlign: 'center',
    },
    button: {
        backgroundColor: '#2D8659',
        paddingVertical: 16,
        paddingHorizontal: 48,
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: '600',
    },
});
