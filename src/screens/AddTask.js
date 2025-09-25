import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Alert,
  TouchableOpacity,
  KeyboardAvoidingView,
  FlatList,
  Platform,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CheckBox from '@react-native-community/checkbox';

export default function AddTask() {
  const [task, setTask] = useState('');
  const [data, setData] = useState([]);
  const [isSelected, setIsSelected] = useState([]);
  const [editTaskId, setEditTaskId] = useState(null); // Store editing task by ID

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const storedTasks = await AsyncStorage.getItem('data');
        if (storedTasks) {
          setData(JSON.parse(storedTasks));
        }
      } catch (error) {
        console.error('Error fetching tasks:', error);
      }
    };

    fetchTasks();
  }, []);

  const toggleSelection = taskId => {
    // that takes taskId as a parameter.
    if (isSelected.includes(taskId)) {
      // check if an element exists in an array
      setIsSelected(prev => prev.filter(id => id !== taskId));
    } else {
      setIsSelected(prev => [...prev, taskId]);
    }
  };

  const addTask = async () => {
    if (task.trim() === '') {
      Alert.alert('Error', 'Task cannot be empty.');
      return;
    }
    try {
      let updatedTasks = [...data];
      if(editTaskId) {
        updatedTasks = updatedTasks.map(t =>
          t.id === editTaskId ? {...t, text: task} : t,
        );
        setEditTaskId(null); // Exit edit mode
      } else {
        const newTask = {id: Date.now().toString(), text: task};
        updatedTasks.push(newTask);
      }

      setData(updatedTasks);
      await AsyncStorage.setItem('data', JSON.stringify(updatedTasks));
      setTask('');
    } catch (error) {
      console.error('Error adding/updating task:', error);
    }
  };

  const editTask = task => {
    setTask(task.text);
    setEditTaskId(task.id);
  };

  const deleteTask = taskId => {
    const updatedTasks = data.filter(task => task.id !== taskId);
    const updatedSelection = isSelected.filter(id => id !== taskId);

    setData(updatedTasks);
    setIsSelected(updatedSelection);
    AsyncStorage.setItem('data', JSON.stringify(updatedTasks));

    if (editTaskId === taskId) {
      setEditTaskId(null);
      setTask('');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}>
      <View style={styles.innerContainer}>
        <Text style={styles.heading}>Add Task</Text>

        <FlatList
          data={data}
          keyExtractor={item => item.id}
          renderItem={({item}) => (
            <View style={styles.taskItem}>
              <CheckBox
                value={isSelected.includes(item.id)} // check if an element exists in an array(includes)
                onValueChange={() => toggleSelection(item.id)}
                style={styles.checkbox}
              />
              <Text
                style={[
                  styles.taskText,
                  isSelected.includes(item.id) && {
                    textDecorationLine: 'line-through',
                  },
                ]}>
                {item.text}
              </Text>

              <TouchableOpacity
                style={styles.deleteIcon}
                onPress={() => deleteTask(item.id)}>
                <Icon name="delete" size={23} color="#673147" />
              </TouchableOpacity>

              {editTaskId === item.id ? (
                <TouchableOpacity style={styles.editIcon} onPress={addTask}>
                  <Icon name="check" size={23} color="#008000" />
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  style={styles.editIcon}
                  onPress={() => editTask(item)}>
                  <Icon name="edit" size={23} color="#673147" />
                </TouchableOpacity>
              )}
            </View>
          )}
          contentContainerStyle={{paddingBottom: 100}}
        />

        <View style={styles.textContainer}>
          <TextInput
            style={styles.textInput}
            onChangeText={setTask}
            value={task}
            placeholder="Enter Task"
            placeholderTextColor="#999"
          />
          <TouchableOpacity style={styles.addIcon} onPress={addTask}>
            <Icon name="add" size={40} color="#673147" />
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  innerContainer: {
    flex: 1,
  },
  heading: {
    fontSize: 25,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 20,
    color: '#8B4000',
  },
  textContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 10,
    // borderTopWidth: 1,
    // borderColor: '#ccc',
    backgroundColor: '#fff',
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: 'black',
    borderColor: '#673147',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: 'white',
  },
  addIcon: {
    marginLeft: 10,
  },
  taskItem: {
    flexDirection: 'row',
    backgroundColor: 'rgb(248, 233, 215)',
    padding: 6,
    borderRadius: 8,
    marginBottom: 10,
    elevation: 1,
    margin: 8,
    alignItems: 'center',
  },
  taskText: {
    marginLeft: 10,
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  checkbox: {
    alignSelf: 'center',
  },
  deleteIcon: {
    marginTop: 5,
  },
  editIcon: {
    marginTop: 5,
    marginLeft: 12,
    marginRight: 10,
  },
});
