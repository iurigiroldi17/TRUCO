import { useState } from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';

export default function App() {
  // Contador simples
  const [contador, setContador] = useState(0);

  // Dois times
  const [nos, setNos] = useState(0);
  const [eles, setEles] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Marcador</Text>

      {/* Contador simples */}
      <Text style={styles.numero}>Contador: {contador}</Text>
      <View style={styles.botoes}>
        <Button title="+" onPress={() => setContador(contador + 1)} />
        <Button title="-" onPress={() => setContador(contador - 1)} />
      </View>

      {/* Placar dois times */}
      <Text style={styles.numero}>Nós: {nos}</Text>
      <Button title="+ Nós" onPress={() => setNos(nos + 1)} />

      <Text style={styles.numero}>Eles: {eles}</Text>
      <Button title="+ Eles" onPress={() => setEles(eles + 1)} />

      {/* Botões de aposta Truco para Nós */}
      <Text style={[styles.numero, { marginTop: 20 }]}>Apostas Nós</Text>
      <View style={styles.botoes}>
        <Button title="Truco +3" onPress={() => setNos(nos + 3)} />
        <Button title="Seis +6" onPress={() => setNos(nos + 6)} />
        <Button title="Nove +9" onPress={() => setNos(nos + 9)} />
        <Button title="Doze +12" onPress={() => setNos(nos + 12)} />
      </View>

      {/* Você pode criar outra linha de apostas para "Eles" se quiser */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 30,
    marginBottom: 20,
  },
  numero: {
    fontSize: 24,
    marginVertical: 10,
  },
  botoes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10, // se der erro, pode remover o gap
    marginBottom: 20,
  },
});