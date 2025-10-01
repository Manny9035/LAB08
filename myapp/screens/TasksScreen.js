import React, { useEffect, useState, useContext } from "react";
import { View, Text, FlatList, TextInput, Button, TouchableOpacity } from "react-native";
import { db } from "../firebaseconfig";
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot,
  updateDoc,
} from "firebase/firestore";
import { ProjectContext } from "../projectcontext";

export default function TasksScreen({ navigation }) {
  const { selectedProject, setSelectedProject } = useContext(ProjectContext);
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  useEffect(() => {
    if (!selectedProject) return;
    const projRef = doc(db, "projects", selectedProject.id);

    // Watch project deletion
    const unsubProject = onSnapshot(projRef, (docSnap) => {
      if (!docSnap.exists()) {
        setSelectedProject(null);
        navigation.navigate("Projects");
      }
    });

    // Watch tasks
    const tasksRef = collection(db, "projects", selectedProject.id, "tasks");
    const unsubTasks = onSnapshot(tasksRef, (snapshot) => {
      const data = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      setTasks(data);
      updateDoc(projRef, { tasksCount: data.length });
    });

    return () => {
      unsubTasks();
      unsubProject();
    };
  }, [selectedProject]);

  const addTask = async () => {
    if (!newTask.trim()) return;
    await addDoc(collection(db, "projects", selectedProject.id, "tasks"), {
      name: newTask,
    });
    setNewTask("");
  };

  const deleteTask = async (taskId) => {
    await deleteDoc(doc(db, "projects", selectedProject.id, "tasks", taskId));
  };

  if (!selectedProject) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>No project selected.</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 20 }}>
      {tasks.length === 0 ? (
        <Text>No tasks found for this project.</Text>
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                marginBottom: 10,
                padding: 10,
                backgroundColor: "#f9f9f9",
                borderRadius: 10,
              }}
            >
              <Text>{item.name}</Text>
              <TouchableOpacity onPress={() => deleteTask(item.id)}>
                <Text style={{ color: "red" }}>Delete</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}

      <TextInput
        value={newTask}
        onChangeText={setNewTask}
        placeholder="New Task"
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          padding: 10,
          borderRadius: 10,
          marginBottom: 10,
        }}
      />
      <Button title="Add Task" onPress={addTask} />
    </View>
  );
}
