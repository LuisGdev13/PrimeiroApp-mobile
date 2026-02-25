import { Text, View, StyleSheet } from "react-native";

export default function App() {
  return (
    <View> style={styles.main}
      <Text> Luisinho gameplay</Text>
      <Text>Aula</Text>
    </View>
  )
}


const styles = StyleSheet.create({
 main:{
      flex:1,
      justifyContent:"center",
      alignItems:"center,"
  } 
})