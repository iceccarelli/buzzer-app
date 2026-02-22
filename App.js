import * as React from 'react';
import styles from './styles'; 
import { useState } from 'react';

import { Dimensions } from 'react-native';
import { View, Text, TouchableOpacity, TextInput, StyleSheet, Button, ScrollView } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { FontAwesome as Icon } from '@expo/vector-icons';
import Settings from './Settings';
import AccountInformationScreen from './AccountInformationScreen';
import PaymentOptionsScreen from './PaymentOptionsScreen';
import AddPaymentMethodScreen from './AddPaymentMethodScreen';
import ShippingAddressScreen from './ShippingAddressScreen';
import NotificationPreferencesScreen from './NotificationPreferencesScreen';
import PrivacyOptionsScreen from './PrivacyOptionsScreen';
import LoginScreen from './LoginScreen';
import BuzzScreen from './BuzzScreen';
import ZusammenfassungScreen from './ZusammenfassungScreen'
import PlacedOrdersScreen from './PlacedOrdersScreen'
import Bidersladen from './Bidersladen'
import BidTableLadenScreen from './BidTableLadenScreen'
import AcknowledgementFromBiderToClient from './AcknowledgementFromBiderToClient'


const Stack = createStackNavigator();



const iPhoneModels = [
  { model: 'iPhone5', screen: 'Iphone5Screen' },
  { model: 'iPhone5s', screen: 'Iphone5sScreen' },
  { model: 'iPhone6', screen: 'Iphone6Screen' },
  { model: 'iPhone6s', screen: 'Iphone6sScreen' },
  { model: 'iPhone6 plus', screen: 'Iphone6PlusScreen' },
];

const AndroidModels = [
  { model: 'Galaxy A14', screen: 'GalaxyA14Screen' },
  { model: 'Galaxy S23 Ultra', screen: 'GalaxyS23UltraScreen' },
  { model: 'Galaxy A14 5G', screen: 'GalaxyA145GScreen' },
  { model: 'Galaxy A54 5G', screen: 'GalaxyA545GScreen' },
  { model: 'Galaxy A34 5G', screen: 'GalaxyA345GScreen' },
];

const screens = {
  PhoneScreen: "This is the Phone Screen",
  CarsScreen: "This is the Cars Screen",
  IphoneScreen: "This is the Iphone Screen",
  Iphone5Screen: "This is the Iphone5 Screen",
  Iphone5sScreen: "This is the Iphone5s Screen",
  Iphone6Screen: "This is the iPhone6 Screen",
  Iphone6sScreen: "This is the iPhone6s Screen",
  Iphone6PlusScreen: "This is the iPhone6 Plus Screen",
  AndroidScreen: "This is the Android Screen",
  // Add more screens here as needed
};

const toggleShowState = (key) => {
  setIsMiddle(false);
  setShowState((prev) => ({ ...prev, [key]: !prev[key] }));
};
const screenWidth = Dimensions.get('window').width;

const Screen = ({ route }) => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text>{route.params.text}</Text>
  </View>
);
const HomeScreen: React.FC<any> = ({ navigation,route }) => {
  const [showMenu, setShowMenu] = useState(false);
  const [selectedPhone, setSelectedPhone] = useState(null);
  const { pressedButtons = [], userEnteredDetails = "" } = route.params;
  const [details, setDetails] = useState(userEnteredDetails || "");
  const orderDetails = route.params?.orderDetails || "";
const [searchTerm, setSearchTerm] = useState("");
  const repairOptionsCount = 10;

  const [buttonPressCounts, setButtonPressCounts] = useState(Array(repairOptionsCount).fill(0));
  const [isMiddle, setIsMiddle] = useState(true);

  const navigateTo = (screenName: string) => {
    switch (screenName) {
      case 'Home':
        navigation.navigate('Home');
        break;
      case 'ZusammenfassungScreen':
        navigation.navigate('ZusammenfassungScreen');
        break;
      case 'SettingsScreen':
        navigation.navigate('SettingsScreen');
        break;
      case 'AccountInformationScreen':
        navigation.navigate('AccountInformationScreen');
        break;
      case 'Placed Orders':
        navigation.navigate('Placed Orders');
        break;
      case 'PaymentOptionsScreen':
        navigation.navigate('PaymentOptionsScreen');
        break;
      case 'AddPaymentMethod':
        navigation.navigate('AddPaymentMethod');
        break;
      case 'ShippingAddressScreen':
        navigation.navigate('ShippingAddressScreen');
        break;
      case 'NotificationPreferencesScreen':
        navigation.navigate('NotificationPreferencesScreen');
        break;
      case 'PrivacyOptionsScreen':
        navigation.navigate('PrivacyOptionsScreen');
        break;
      case 'BuzzScreen':
        navigation.navigate('BuzzScreen');
        break;
        case 'Login':
        navigation.navigate('Login');
        break;
      // Add more cases if needed
      default:
        console.log('Screen not found:', screenName);
    }
};



  const [showState, setShowState] = useState({
    showIphoneDetails: false,
    showAndroidDetails: false,
    showHomeButtons: false,
    showBuildingButtons: false,
    showToolButtons: false,
    showAircraftButtons: false,
    showTrainButtons: false,
    showPhoneScreenButtons: false,
    showCarsScreenButtons: false,
    showRepairButtons: false,
    showTrucksDetails: false,
    showCarsDetails: false,
  });




  const toolsData = [
    { name: "Phones", icon: "mobile-phone", size: 40, stateKey: 'showPhoneScreenButtons' },
    { name: "Cars", icon: "car", size: 30, stateKey: 'showCarsScreenButtons' },
    { name: "Home", icon: "home", size: 30, stateKey: 'showHomeButtons' },
    { name: "Building", icon: "building", size: 30, stateKey: 'showBuildingButtons' },
    { name: "Airplane", icon: "plane", size: 30, stateKey: 'showAircraftButtons' },
    { name: "Train", icon: "train", size: 30, stateKey: 'showTrainButtons' },
    { name: "Tools", icon: "wrench", size: 30, stateKey: 'showToolButtons' },
    { name: "computer", icon: "laptop", size: 30, stateKey: 'showToolButtons' },
    { name: "watch", icon: "clock-o", size: 30, stateKey: 'showToolButtons' },
    { name: "drinks", icon: "glass", size: 30, stateKey: 'showPhoneScreenButtons' },
    { name: "Food", icon: "shopping-cart", size: 30, stateKey: 'showPhoneScreenButtons' },
    { name: "Hotel", icon: "hotel", size: 30, stateKey: 'showPhoneScreenButtons' },
  ];

  const toggleShowState = (key) => {
    setShowState((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Filter to get the names of the buttons pressed
  const repairOptions = ['AUSTAUSCH DISPLAYEINHEIT (ORGINALQUALITÄT)',
      'AUSTAUSCH DISPLAYEINHEIT (NACHBAU QUALITÄTSKLASSE A)',
      'BACKCOVER/ RÜCKSEITE AUSTAUSCH',
      'HAUPTKAMERA REPARATUR/ AUSTAUSCH',
      'KAMERAGLAS AUSTAUSCH',
      'BATTERIE/ AKKU AUSTAUSCH',
      'SCHADENSANALYSE',
      'WASSERSCHADEN BEHANDLUNG',
      'AN-/ AUSSCHALTER (POWERBUTTON)',
      'LAUT / LEISE / STUMM SCHALTER REPARATUR']; // Your repair options



const goToBuzzScreen = () => {
  // Ensure all the necessary variables are defined and in scope
  if (!buttonPressCounts || !repairOptions || !details || !navigation) {
    console.error("Required data is not available.");
    return;
  }

  // Filter to get the names of the buttons pressed
  const pressedButtons = repairOptions.filter((_, index) => buttonPressCounts[index] > 0);

  if (pressedButtons.length > 0) {
    navigation.navigate('ZusammenfassungScreen', {
      pressedButtons,
      userEnteredDetails: details,
      // Assuming you've selected a phone model, you should have something like this:
      selectedPhoneModel: selectedPhone // this assumes selectedPhone is in scope
    });
  } else {
    console.error("No buttons have been pressed!");
  }
};

  return (
    
     <ScrollView style={globalStyles.container}>
<>
     <View style={globalStyles.searchBar}>
    <Icon name="search" size={24} color="#000" />
    <TextInput
      placeholder="Need help with..."
      onChangeText={text => setSearchTerm(text)}
      value={searchTerm}
      style={globalStyles.textInput}
    />
    <TouchableOpacity onPress={() => setShowMenu(!showMenu)} style={globalStyles.menuButton}>
      <Icon name="bars" size={24} color="#000" />
    </TouchableOpacity>
</View>

{showMenu && (
    <View style={styles.dropdown}>
      {[
            'Login',
    'Home',
    'ZusammenfassungScreen',
    'SettingsScreen',
    'AccountInformationScreen',
    'Placed Orders',
    'PaymentOptionsScreen',
    'AddPaymentMethod',
    'ShippingAddressScreen',
    'NotificationPreferencesScreen',
    'PrivacyOptionsScreen',
    'BuzzScreen'
].map((menuItem) => (
        <TouchableOpacity key={menuItem} onPress={() => navigateTo(menuItem)} style={styles.menuItemButton}>
          <Text style={styles.menuItem}>{menuItem}</Text>
        </TouchableOpacity>
      ))}
    </View>
)}

{pressedButtons && pressedButtons.length > 0 && (
    <View style={styles.pressedButtonsContainer}>
        <Text style={styles.title}>Pressed Buttons:</Text>
        {pressedButtons.map((button, index) => (
          <Text key={index} style={styles.buttonText}>{button}</Text>
        ))}
    </View>
)}


        <Text>Your order of {orderDetails.itemName} is being processed.</Text>


<ScrollView horizontal={true} style={[styles.iconBar, { paddingLeft: 5 }]} showsHorizontalScrollIndicator={true} contentContainerStyle={styles.scrollContent}>

  <View style={styles.iconBar}>
    {toolsData.map((tool, index) => {
      if (tool.name.toLowerCase().includes(searchTerm.toLowerCase())) {
        return (
          <TouchableOpacity key={index} onPress={() => toggleShowState(tool.stateKey)}>
            <View style={styles.iconWithLabel}>
              <View style={styles.iconContainer}>
                <Icon name={tool.icon} size={tool.size} color="#FFF" />
              </View>
              <Text style={styles.iconLabel}>{tool.name}</Text>
            </View>
          </TouchableOpacity>
        );
      } else {
        return null;
      }
    })}
  </View>
</ScrollView>














{showState.showPhoneScreenButtons && (
        <>

      <TouchableOpacity style={styles.button} onPress={() => console.log('Model')}>
        <Text style={styles.buttonText}>Handy Model</Text>
      </TouchableOpacity>
     <View style={styles.iconBar}>
        <TouchableOpacity onPress={() => { 
    setShowState(prev => ({ ...prev, showIphoneDetails: !prev.showIphoneDetails, showAndroidDetails: false })); 
}}>

          <View style={styles.iconWithLabel}>
            <View style={styles.iconContainer}>
              <Icon name="apple" size={40} color="#FFF" />
            </View>
            <Text style={styles.iconLabel}>iPhone</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => { 
    setShowState(prev => ({ ...prev, showAndroidDetails: !prev.showAndroidDetails, showIphoneDetails: false })); 
}}>
          <View style={styles.iconWithLabel}>
            <View style={styles.iconContainer}>
              <Icon name="android" size={40} color="#FFF" />
            </View>
            <Text style={styles.iconLabel}>Android</Text>
          </View>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.button_1} onPress={() => console.log('Retailers')}>
        <Text style={styles.buttonText}>Reparaturart Auswaehlen</Text>
      </TouchableOpacity>


</>
      )}

       {showState.showCarsScreenButtons && (
        <View style={styles.iconBar}>
      
      <TouchableOpacity onPress={() => { setShowTrucksDetails(!showTrucksDetails); setShowCarsDetails(false); }}>
        <View style={styles.iconWithLabel}>
          <View style={styles.iconContainer}>
            <Icon name="truck" size={40} color="#FFF" />  {/* Assuming 'truck' is the correct icon name */}
          </View>
          <Text style={styles.iconLabel}>Trucks</Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => { setShowCarsDetails(!showCarsDetails); setShowTrucksDetails(false); }}>
        <View style={styles.iconWithLabel}>
          <View style={styles.iconContainer}>
            <Icon name="car" size={40} color="#FFF" />   {/* Assuming 'car' is the correct icon name */}
          </View>
          <Text style={styles.iconLabel}>Cars</Text>
        </View>
      </TouchableOpacity>

    </View>
      )}




{showState.showIphoneDetails ? (
      <ScrollView horizontal={true} style={styles.iconBar}>
        {iPhoneModels.map((phone) => (
          <TouchableOpacity key={phone.screen} onPress={() => {
    
    setShowState(prev => ({ ...prev, showRepairButtons: !prev.showRepairButtons }));
    setSelectedPhone(phone); 
 
}}>
            <View style={styles.iconWithLabel}>
              <View style={styles.iconContainer}>
                <Icon name="apple" size={40} color="#FFF" />
              </View>
              <Text style={styles.iconLabel}>{phone.model}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    ) : showState.showAndroidDetails ? (
      <ScrollView horizontal={true} style={styles.iconBar} >
        {AndroidModels.map((phone) => (
          <TouchableOpacity key={phone.screen} onPress={() => {
    
    setShowRepairButtons(!showRepairButtons); 
    setSelectedPhone(phone); 
}}>
            <View style={styles.iconWithLabel}>
              <View style={styles.iconContainer}>
                <Icon name="android" size={40} color="#FFF" />
              </View>
              <Text style={styles.iconLabel}>{phone.model}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    ) : (
      <View style={{ alignItems: 'center', marginTop: 20 }}>
       
      </View>
    )}



   { showState.showRepairButtons && (
  <>



<ScrollView vertical={true} style={{ padding: 10 }}>
  <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-around' }}>
    {['AUSTAUSCH DISPLAYEINHEIT (ORGINALQUALITÄT)',
      'AUSTAUSCH DISPLAYEINHEIT (NACHBAU QUALITÄTSKLASSE A)',
      'BACKCOVER/ RÜCKSEITE AUSTAUSCH',
      'HAUPTKAMERA REPARATUR/ AUSTAUSCH',
      'KAMERAGLAS AUSTAUSCH',
      'BATTERIE/ AKKU AUSTAUSCH',
      'SCHADENSANALYSE',
      'WASSERSCHADEN BEHANDLUNG',
      'AN-/ AUSSCHALTER (POWERBUTTON)',
      'LAUT / LEISE / STUMM SCHALTER REPARATUR'].map((text, index) => (
      <TouchableOpacity
        key={index}
        style={{ 
          backgroundColor: buttonPressCounts[index] > 0 ? 'green' : '#232F3E', 
          padding: 5, 
          margin: 5, 
          flexBasis: '38%' 
        }}
        onPress={() => {
      let newCounts = [...buttonPressCounts];
      if (newCounts[index] == 1) {
        newCounts[index] = 0;
      } else {
        newCounts[index]++;
      }
      setButtonPressCounts(newCounts);
    }}
      >
        <Text style={{ color: '#FFF', textAlign: 'center' }}>{text}</Text>
      </TouchableOpacity>
    ))}
  </View>
</ScrollView>

<ScrollView vertical={true} StyleSheet={{ padding: 10 }}>
  <View style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
    {
      // Count the total number of selections made
      buttonPressCounts.reduce((a, b) => a + b, 0) > 0 &&
      <Text style={{ marginBottom: 10, fontWeight: 'bold' }}>
        You would like {buttonPressCounts.reduce((a, b) => a + b, 0)} orders for you
      </Text>
    }
    {['AUSTAUSCH DISPLAYEINHEIT (ORGINALQUALITÄT)',
    'AUSTAUSCH DISPLAYEINHEIT (NACHBAU QUALITÄTSKLASSE A)',
      'BACKCOVER/ RÜCKSEITE AUSTAUSCH',
      'HAUPTKAMERA REPARATUR/ AUSTAUSCH',
      'KAMERAGLAS AUSTAUSCH',
      'BATTERIE/ AKKU AUSTAUSCH',
      'SCHADENSANALYSE',
      'WASSERSCHADEN BEHANDLUNG',
      'AN-/ AUSSCHALTER (POWERBUTTON)',
      'LAUT / LEISE / STUMM SCHALTER REPARATUR'
      //... other button texts
    ].map((text, index) => (
      buttonPressCounts[index] > 0 && (
        <Text key={index} style={{ padding: 5, textAlign: 'left', color: 'black', fontWeight: 'bold' }}>
          {index + 1}. {text}
        </Text>
      )
    ))}
  </View>
</ScrollView>


<TouchableOpacity style={globalStyles.button_1} onPress={() => console.log('Settings')}>
  <Icon name="plane" size={24} color="#FFF" style={globalStyles.buttonIcon} />
  <Text style={globalStyles.buttonText}>Für Phone Händler Finden </Text>
</TouchableOpacity>
<TextInput placeholder="Additional Details" style={globalStyles.textarea} multiline value={details} onChangeText={setDetails} />
<View style={globalStyles.navBar}>
  <Text onPress={() => alert('Navigating...')}>☰</Text>
  <TextInput
    value={searchTerm}
    onChangeText={setSearchTerm}
    placeholder="PLZ..."
    style={globalStyles.searchInput}
  />
  <TouchableOpacity onPress={() => console.log('Location')}>
    <Icon name="map-marker" style={globalStyles.icon} size={30} />
  </TouchableOpacity>
</View>
<TouchableOpacity style={globalStyles.homeButton} onPress={goToBuzzScreen}>
  <Icon name="plane" size={24} color="#FFF" style={globalStyles.buttonIcon} />
  <Text style={globalStyles.buttonText}>Zusammenfassung</Text>
</TouchableOpacity>


</>
)}


      
    </>
    <View style={styles.footer} style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%', paddingHorizontal: 10 }}>
    <TouchableOpacity style={styles.footerButton} onPress={() => navigation.navigate('SettingsScreen')}>
        <Icon name="cog" size={40} color="#232F3E" />
    </TouchableOpacity>
    <TouchableOpacity style={styles.footerButton} onPress={() => navigation.goBack()}>
        <Icon name="arrow-left" size={40} color="#232F3E" />
    </TouchableOpacity>
</View>
    
    </ScrollView>
    
  );
};
const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#F6F6F6'
  },
  searchBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#EFEFEF',
    padding: 10,
    borderRadius: 8,
    marginBottom: 15
  },
  textInput: {
    flex: 1,
    padding: 10,
    borderRadius: 8,
    backgroundColor: '#FFF',
    marginHorizontal: 10
  },
  menuButton: {
    padding: 5
  },
  button_1: {
    backgroundColor: '#FF5A5F',
    padding: 15,
    borderRadius: 8,
    flexDirection: 'row',  // Added to allow icon and text side by side
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 10
  },
  buttonIcon: {
    marginRight: 10,  // spacing between the icon and the text
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  textarea: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    padding: 10,
    borderRadius: 8,
    fontSize: 16,
    color: '#333',
    marginTop: 10,
    minHeight: 100
  },
  navBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
    borderColor: '#E0E0E0',
    borderWidth: 1,
    borderRadius: 8,
    marginTop: 10
  },
  searchInput: {
    flex: 1,
    borderRadius: 6,
    backgroundColor: '#F6F6F6',
    paddingHorizontal: 10,
    fontSize: 16,
    color: '#333',
    marginHorizontal: 10
  },
  icon: {
    color: '#232F3E',
    fontSize: 24
  },
  homeButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#2980B9', // more vibrant blue
        padding: 15,
        borderRadius: 35,
        marginTop: 20,
    },
  // ... Add more global styles as needed ...
});
export default function App() {
  return (
    <NavigationContainer>
    <Stack.Navigator initialRouteName="Login">
      
       <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Home" component={HomeScreen} initialParams={{ pressedButtons: [] }}/>
        <Stack.Screen name="ZusammenfassungScreen" component={ZusammenfassungScreen} initialParams={{ pressedButtons: [] , userEnteredDetails:"" , radius:"" ,selectedPhoneModel: null }} />
        <Stack.Screen name="Placed Orders" component={PlacedOrdersScreen} initialParams={{ pressedButtons: [] , userEnteredDetails:"", bids:[]}}  />
        <Stack.Screen name="BidTableLadenScreen" component={BidTableLadenScreen} initialParams={{ pressedButtons: [] , userEnteredDetails:"", radius:"", bidData: [] }}  />
        <Stack.Screen name="AcknowledgementFromBiderToClient" component={AcknowledgementFromBiderToClient} initialParams={{ pressedButtons: [] , userEnteredDetails:"", radius:"", bidData: [] }}  />

        <Stack.Screen name="Bidersladen" component={Bidersladen} initialParams={{ pressedButtons: [] , userEnteredDetails:"", radius:""  }}  />
        <Stack.Screen name="SettingsScreen" component={Settings} />
        <Stack.Screen name="AccountInformationScreen" component={AccountInformationScreen} />
        <Stack.Screen name="PaymentOptionsScreen" component={PaymentOptionsScreen} /> 
        <Stack.Screen name="AddPaymentMethod" component={AddPaymentMethodScreen} />
        <Stack.Screen name="ShippingAddressScreen" component={ShippingAddressScreen} />
        <Stack.Screen name="NotificationPreferencesScreen" component={NotificationPreferencesScreen} />
        <Stack.Screen name="PrivacyOptionsScreen" component={PrivacyOptionsScreen} />
        <Stack.Screen name="BuzzScreen" component={BuzzScreen} initialParams={{ pressedButtons: [] }} />



        {Object.keys(screens).map((screen, index) => (
  <Stack.Screen key={index} name={screen} component={Screen} initialParams={{ text: screens[screen] }} />
))}
        <Stack.Screen 
    name="SearchScreen" 
    component={Screen} 
    initialParams={{ text: "This is the Search Screen" }}
/>


<Stack.Screen 
    name="GoBackScreen" 
    component={Screen} 
    initialParams={{ text: "This is the Go Back Screen" }}
/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}


