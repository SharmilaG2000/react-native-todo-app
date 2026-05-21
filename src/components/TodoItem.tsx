
import React from "react";

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from "react-native";

type Todo = {
  id: string;
  text: string;
  completed: boolean;
};

type Props = {
  item: Todo;
  deleteTask: (id: string) => void;
  toggleComplete: (id: string) => void;

  editingId: string | null;
  setEditingId: (id: string | null) => void;

  editText: string;
  setEditText: (text: string) => void;

  updateTask: (id: string) => void;
};

export default function TodoItem({
  item,
  deleteTask,
  toggleComplete,

  editingId,
  setEditingId,

  editText,
  setEditText,

  updateTask,

}: Props) {

  return (

    <View style={styles.taskContainer}>

      {editingId === item.id ? (

        <>

          <TextInput
            value={editText}
            onChangeText={setEditText}
            style={styles.input}
          />

          <TouchableOpacity
            onPress={() => updateTask(item.id)}
          >
            <Text style={styles.saveText}>
              Save
            </Text>
          </TouchableOpacity>

        </>

      ) : (

        <>

          <TouchableOpacity
            onPress={() => toggleComplete(item.id)}
          >

            <Text
              style={[
                styles.taskText,
                item.completed && styles.completed,
              ]}
            >
              {item.text}
            </Text>

          </TouchableOpacity>

          <View style={styles.buttonContainer}>

            <TouchableOpacity
              onPress={() => {
                setEditingId(item.id);
                setEditText(item.text);
              }}
            >
              <Text style={styles.editText}>
                Edit
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => deleteTask(item.id)}
            >
              <Text style={styles.deleteText}>
                Delete
              </Text>
            </TouchableOpacity>

          </View>

        </>

      )}

    </View>
  );
}

const styles = StyleSheet.create({

  taskContainer: {
    backgroundColor: "#f2f2f2",
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
  },

  taskText: {
    fontSize: 18,
    marginBottom: 10,
  },

  completed: {
    textDecorationLine: "line-through",
    color: "gray",
  },

  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  deleteText: {
    color: "red",
    fontWeight: "bold",
  },

  editText: {
    color: "blue",
    fontWeight: "bold",
  },

  saveText: {
    color: "green",
    fontWeight: "bold",
    marginTop: 10,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 8,
  },

});

