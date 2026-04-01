import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    secButton: {
        paddingVertical: 10,
        backgroundColor: '#0793cf',
        marginVertical: 15,
        borderWidth: 2,
        borderColor: '#e40000',
        borderRadius: 5,
        alignItems: 'center',
        justifyContent: 'center'
    },

    buttonPressed: {
        backgroundColor: '#046a94', // azul mais escuro
        borderColor: '#a80000' // vermelho mais escuro
    },

        text: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16
    }
})