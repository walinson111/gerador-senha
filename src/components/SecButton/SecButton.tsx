import React, { useState } from "react";
import { View, Text, Pressable, TextInput } from "react-native";

import { styles } from "./SecButtonStyles";
import { passwordService } from "../../service/passwordService";

export function SecButton(){
    const [pass, setPass] = useState('');
    const [length, setLength] = useState('8');

    function handlePassword(){
        const size = parseInt(length);

        if(isNaN(size) || size <= 0){
            console.log("Tamanho inválido, digite novamente!");
            return;
        }

        let token = passwordService(size);
        setPass(token);

    }

    function handleCopy(){
        console.log("Senha copiada:", pass);
    }

    return(
        <View>

            {/* TAMANHO DA SENHA */}
            <Text>Quantidade de caracteres:</Text>
            <TextInput
                style={{
                    borderWidth: 1,
                    marginVertical: 10,
                    padding: 8
                }}
                keyboardType="numeric"
                value={length}
                onChangeText={setLength}
            />

            {/* BOTÕES */}
            <Pressable
                onPress={handlePassword}
                style={({ pressed }) => [
                    styles.secButton,
                    pressed && styles.buttonPressed
                ]}
            >
                <Text style={styles.text}>GERAR SENHA 🙊</Text>
            </Pressable>

            <Pressable
                onPress={handleCopy}
                style={({ pressed }) => [
                    styles.secButton,
                    pressed && styles.buttonPressed
                ]}
            >
                <Text style={styles.text}>COPIAR 🗒️</Text>
            </Pressable>

            {/* RESULTADO */}
            <Text>Senha: {pass}</Text>

        </View>
    )
}