
import { useState } from 'react';
import { Button, StyleSheet, Text, TextInput } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const TextInputExample = () => {
    const [text, onChangeText] = useState('Useless Text');
    const [number, onChangeNumber] = useState('');

    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.container}>
                <Text style={styles.labelinput}>Grup</Text>
                <TextInput
                    style={styles.input}
                    onChangeText={onChangeText}
                    placeholder="Isikan Grup"
                    placeholderTextColor="#A0AAB8"
                />
                <Text style={styles.labelinput}>Nama:</Text>
                <TextInput
                    style={styles.input}
                    onChangeText={onChangeNumber}
                    value={number}
                    placeholder="Isikan Nama"
                    placeholderTextColor="#A0AAB8"
                />
                <Button
                    title="Simpan"
                    color="#3978B9"
                />
            </SafeAreaView>
        </SafeAreaProvider>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 20,
        paddingTop: 25,
    },

    input: {
        height: 48,
        marginVertical: 10,
        marginBottom: 22,
        borderWidth: 1,
        borderColor: '#DCE5EF',
        borderRadius: 10,
        paddingHorizontal: 14,
        backgroundColor: '#F8FAFC',
        fontSize: 14,
        color: '#26384D',
    },

    labelinput: {
        fontSize: 15,
        fontWeight: '700',
        color: '#142B4A',
        marginLeft: 2,
        marginTop: 8,
    },
});

export default TextInputExample;
