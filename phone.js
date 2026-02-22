import * as React from 'react';
import { View, Text, TouchableOpacity, TextInput, StyleSheet, Button } from 'react-native';

import { FontAwesome as Icon } from '@expo/vector-icons';

const App: React.FC = () => {
  const [search, setSearch] = React.useState('');

  const onSearch = () => {
    console.log(`Searching for ${search}`);
  };

  return (
    <>
      
<View style={styles.iconBar}>
<View style={styles.iconBar}>
<TouchableOpacity onPress={() => alert('Phones')}>
    <View style={styles.iconWithLabel}>
      <View style={styles.iconContainer}>
        <Icon name="mobile" size={30} color="#FFF" />
      </View>
      <Text style={styles.iconLabel}>Phones</Text>
    </View>
  </TouchableOpacity>

  <TouchableOpacity onPress={() => alert('Cars')}>
    <View style={styles.iconWithLabel}>
      <View style={styles.iconContainer}>
        <Icon name="car" size={30} color="#FFF" />
      </View>
      <Text style={styles.iconLabel}>Cars</Text>
    </View>
  </TouchableOpacity>
  
  

  
</View>
</View>
      <TouchableOpacity style={styles.button} onPress={() => console.log('Model')}>
        <Text style={styles.buttonText}>Model</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => console.log('Retailers')}>
        <Text style={styles.buttonText}>Reparatur</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => console.log('Settings')}>
        <Text style={styles.buttonText}>Zusammenfassung</Text>
      </TouchableOpacity>

  <View style={styles.navBar}>
        <Text onPress={() => console.log('Navigating...')}>☰</Text>
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search..."
          style={styles.searchInput}
        />
        <Button title="Buzz" onPress={onSearch} />
      </View>

      <View style={styles.bottomNavBar}>
        <TouchableOpacity onPress={() => console.log('Settings')}>
          <Icon name="cog" size={30} color="#232F3E" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => console.log('Location')}>
          <Icon name="map-marker" size={30} color="#232F3E" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => console.log('Go Back')}>
          <Icon name="arrow-left" size={30} color="#232F3E" />
        </TouchableOpacity>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  navBar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    marginTop: 220,
    backgroundColor: '#f0f0f0',
  },
  searchInput: {
    flex: 1,
    padding: 10,
    marginHorizontal: 10,
    backgroundColor: '#fff',
    borderRadius: 4,
    elevation: 2,
  },
  button: {
    padding: 10,
    backgroundColor: '#232F3E',
    borderColor: '#FF9900',
    borderWidth: 1,
    marginTop: 10,
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  iconBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 10,
    marginTop: 10,
    
    
  },
  
  iconWithLabel: {
    alignItems: 'center',
    color: 'blue',
  },

  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30, 
    backgroundColor: '#003366',
    alignItems: 'center',
    justifyContent: 'center',
  },

  iconLabel: {
    color: '#003366',
    marginTop: 5, // Space between the icon and the label
  },
  bottomNavBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    padding: 10,
    borderTopWidth: 1,
    borderColor: '#e0e0e0',
    backgroundColor: '#f0f0f0',
  }
});

export default App;
