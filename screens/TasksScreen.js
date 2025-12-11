import { View, Text, FlatList, StyleSheet } from 'react-native';
import TaskCard from '../components/TaskCard';

const MOCK_TASKS = [
  {
    id: '1',
    title: 'Développer la page d\'accueil',
    description: 'Créer une interface utilisateur attractive avec les composants React Native',
    completed: false,
    details: 'Cette tâche nécessite de créer une page d\'accueil responsive avec un design moderne. Il faut utiliser les composants TaskCard et s\'assurer que la navigation fonctionne correctement.',
  },
  {
    id: '2',
    title: 'Implémenter l\'authentification',
    description: 'Mettre en place un système de connexion sécurisé avec validation',
    completed: false,
    details: 'Implémentation d\'un système d\'authentification avec gestion des sessions, validation des formulaires et navigation conditionnelle vers les zones protégées.',
  },
  {
    id: '3',
    title: 'Configurer la navigation',
    description: 'Intégrer React Navigation avec Stack et Tab navigators',
    completed: true,
    details: 'Configuration complète de React Navigation incluant les navigateurs Stack pour les détails et Tab pour le menu principal. Gestion du passage de paramètres entre les écrans.',
  },
  {
    id: '4',
    title: 'Créer les composants UI',
    description: 'Développer TaskItem, TaskCard et UserProfile comme composants réutilisables',
    completed: true,
    details: 'Création de composants modulaires et réutilisables suivant les meilleures pratiques React Native. Chaque composant est stylisé et optimisé pour la performance.',
  },
  {
    id: '5',
    title: 'Tester l\'application',
    description: 'Effectuer des tests complets de toutes les fonctionnalités',
    completed: false,
    details: 'Tests unitaires et d\'intégration pour s\'assurer que toutes les fonctionnalités fonctionnent correctement. Vérification de la navigation, de l\'authentification et de l\'affichage des données.',
  },
];

export default function TasksScreen({ navigation }) {
  const handleTaskPress = (task) => {
    navigation.navigate('TaskDetails', { 
      taskId: task.id,
      task: task
    });
  };

  const renderTask = ({ item }) => (
    <TaskCard
      title={item.title}
      description={item.description}
      onPress={() => handleTaskPress(item)}
    />
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={MOCK_TASKS}
        renderItem={renderTask}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <Text style={styles.header}>Mes Tâches</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  listContent: {
    paddingVertical: 8,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginHorizontal: 16,
    marginTop: 48,
    marginBottom: 16,
  },
});
