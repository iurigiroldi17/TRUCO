import { useState } from 'react';
import { StyleSheet, Text, View, Button, ScrollView } from 'react-native';

export default function App() {
  // --- ESTADOS ---
  const [nos, setNos] = useState(0);
  const [eles, setEles] = useState(0);
  const [vitoriasNos, setVitoriasNos] = useState(0);
  const [vitoriasEles, setVitoriasEles] = useState(0);

  // --- FUNÇÕES DE REINICIAR (ETAPA 5) ---
  const reiniciarRodada = () => {
    setNos(0);
    setEles(0);
  };

  const novoJogo = () => {
    setNos(0);
    setEles(0);
    setVitoriasNos(0);
    setVitoriasEles(0);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Marcador de Truco</Text>

      {/* Placar de Vitórias (Sets) */}
      <View style={styles.vitoriasContainer}>
        <Text style={styles.vitoriaTexto}>Vitorias Nós: {vitoriasNos}</Text>
        <Text style={styles.vitoriaTexto}>Vitorias Eles: {vitoriasEles}</Text>
      </View>

      <View style={styles.placarPrincipal}>
        {/* Time Nós */}
        <View style={styles.timeBox}>
          <Text style={styles.label}>NÓS</Text>
          <Text style={styles.numero}>{nos}</Text>
          <Button title="+ Nós" onPress={() => setNos(nos + 1)} color="#2ecc71" />
        </View>

        {/* Time Eles */}
        <View style={styles.timeBox}>
          <Text style={styles.label}>ELES</Text>
          <Text style={styles.numero}>{eles}</Text>
          <Button title="+ Eles" onPress={() => setEles(eles + 1)} color="#e74c3c" />
        </View>
      </View>

      <View style={styles.divisor} />

      {/* BOTÕES DA ETAPA 5 */}
      <View style={styles.areaReset}>
        <View style={styles.botaoMargem}>
          <Button title="Reiniciar Rodada" onPress={reiniciarRodada} color="#f39c12" />
        </View>
        
        <View style={styles.botaoMargem}>
          <Button title="Novo Jogo" onPress={novoJogo} color="#34495e" />
        </View>
      </View>
      
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  vitoriasContainer: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 30,
  },
  vitoriaTexto: {
    fontSize: 16,
    fontWeight: '600',
    color: '#555',
  },
  placarPrincipal: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 40,
  },
  timeBox: {
    alignItems: 'center',
    width: '40%',
  },
  label: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  numero: {
    fontSize: 60,
    marginVertical: 10,
    fontWeight: 'bold',
  },
  divisor: {
    height: 1,
    backgroundColor: '#ccc',
    width: '100%',
    marginVertical: 20,
  },
  areaReset: {
    width: '100%',
    paddingHorizontal: 20,
  },
  botaoMargem: {
    marginBottom: 10,
  }
});