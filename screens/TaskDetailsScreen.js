import { View, Text, StyleSheet, ScrollView } from 'react-native';
import TaskItem from '../components/TaskItem';

export default function TaskDetailsScreen({ route }) {
  const { taskId, task } = route.params;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>{task.title}</Text>
          <View style={[styles.statusBadge, task.completed && styles.statusCompleted]}>
            <Text style={styles.statusText}>
              {task.completed ? 'Terminée' : 'En cours'}
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>ID de la tâche</Text>
          <Text style={styles.taskId}>#{taskId}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{task.description}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Détails complets</Text>
          <Text style={styles.details}>{task.details}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>État de la tâche</Text>
          <TaskItem 
            title={task.title}
            completed={task.completed}
            onToggle={() => {}}
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  content: {
    padding: 16,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  statusBadge: {
    backgroundColor: '#FFF3CD',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  statusCompleted: {
    backgroundColor: '#D4EDDA',
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#856404',
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 8,
  },
  taskId: {
    fontSize: 18,
    color: '#333',
    fontWeight: '600',
  },
  description: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
  },
  details: {
    fontSize: 14,
    color: '#666',
    lineHeight: 22,
  },
});
