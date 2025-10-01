import React, { useEffect, useState, useContext } from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { db } from "../firebaseconfig";
import { collection, onSnapshot } from "firebase/firestore";
import { ProjectContext } from "../projectcontext";

export default function ProjectsScreen({ navigation }) {
  const [projects, setProjects] = useState([]);
  const { setSelectedProject } = useContext(ProjectContext);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "projects"), (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setProjects(data);
    });
    return () => unsub();
  }, []);

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <FlatList
        data={projects}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={{
              padding: 15,
              marginBottom: 10,
              backgroundColor: "#eee",
              borderRadius: 10,
            }}
            onPress={() => {
              setSelectedProject(item);
              navigation.navigate("Tasks");
            }}
          >
            <Text style={{ fontSize: 18, fontWeight: "bold" }}>{item.name}</Text>
            <Text>{item.tasksCount || 0} tasks</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
