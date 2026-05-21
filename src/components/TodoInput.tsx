import React from "react";

import {
    View,
    TextInput,
    Button,
    StyleSheet,
} from "react-native";

type Props = {
    task : string,
    setTask : (text: string) => void,
    addTask : () => void,
};

export default function TodoInput({
    task,
    setTask,
    addTask,
}: Props) {
    return (
        <View style = {styles.inputContainer}>
            <TextInput
            placeholder="Enter Task"
            value = {task}
            onChangeText = {setTask}
            style = {styles.input}
            />

            <Button 
            title  = "Add"
            onPress = {addTask}
            />
            
        </View>
    )
}

const styles = StyleSheet.create({
    inputContainer :{
        flexDirection : "row",
        marginBottom : 20,
    },

    input :{
        borderWidth : 1,
        borderColor : "#ccc",
        flex : 1,
        marginRight : 10,
        padding : 10,
        borderRadius : 8,
    },
}) ;