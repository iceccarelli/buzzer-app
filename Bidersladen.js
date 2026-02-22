import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, Button, TouchableOpacity, Image, Platform } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import * as Permissions from 'expo-permissions';
import * as FileSystem from 'expo-file-system';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useActionSheet } from '@expo/react-native-action-sheet';
import { Calendar } from 'react-native-calendars';
import Icon from 'react-native-vector-icons/FontAwesome'; // Example using FontAwesome icons
import { Alert } from 'react-native';



const Bidersladen: React.FC = ({ route, navigation }) => {
    const { orderDetails, pressedButtons, screenFrom, user, selectedPhoneModel } = route.params;
    const { showActionSheetWithOptions } = useActionSheet();
    const [bids, setBids] = useState([]);

    const currentDate = new Date().toISOString().split('T')[0];
    const handleDayPress = (day) => {
        setPickupDate(new Date(day.dateString));
    };

    const [timeframe, setTimeframe] = useState(null);
    const [cost, setCost] = useState(null);
    const [pickupDate, setPickupDate] = useState(null);
    const [showDateTimePicker, setShowDateTimePicker] = useState(false);

    const renderBidItem = ({ item }) => (
        <View style={styles.bidItem}>
            <Text style={styles.bidText}>{item.timestamp}</Text>
            <Text style={styles.bidText}>{item.bidder}</Text>
            <Text style={styles.bidText}>{item.bidValue}</Text>
        </View>
    );
    const handleThreeDotPress = (item) => {
        Alert.alert(
            `Actions for ${item}`,
            "Choose an action",
            [
                { text: "Make Change", onPress: () => console.log(`Make Change pressed for ${item}`) },
                { text: "Delete", onPress: () => console.log(`Delete pressed for ${item}`) },
                { text: "Submit Again", onPress: () => console.log(`Submit Again pressed for ${item}`) }
            ],
            { cancelable: true }
        );
    };

    const navigateToHome = () => {
        navigation.reset({
            index: 0,
            routes: [{ name: 'Home', params: { orderDetails: orderDetails, pressedButtons: pressedButtons } }],
        });
    };
    const determineColor = (item) => {
    return 'green';  // placeholder
  };

const renderBid = ({ item }) => {
    const timestamp = item.timestamp ? item.timestamp.toString() : "";
    const model = selectedPhoneModel && selectedPhoneModel.model ? selectedPhoneModel.model.toString() : "";
    const timeframe = item.timeframe ? item.timeframe.toString() : "";



    return (
        <View style={styles.row}>
            <View style={[styles.cell, { backgroundColor: determineColor(item) }]}></View>
            <Text style={styles.cell}>{timestamp}</Text>
            <Text style={styles.cell}>{model}</Text>
            <View style={styles.cell}>
                {pressedButtons.map((button, index) => (
                    <Text key={index} style={styles.buttonText}>
                        {`${index + 1}. ${button.buttonName || "Unknown Button"} at ${button.timestamp || "Unknown Time"}`}
                    </Text>
                ))}
            </View>
            <Text style={styles.cell}>{orderDetails || 'No Details'}</Text>
           
        </View>
    );
};


    const handleBidSubmission = () => {
    const bidData = {
        timestamp: new Date().toLocaleTimeString(),
        bidValue: cost,
        timeframe: timeframe,
        pickupDate: pickupDate ? pickupDate.toISOString().split('T')[0] : 'Not selected'
    };

    setBids(prevBids => [...prevBids, bidData]);

    navigation.navigate('BidTableLadenScreen', {
    pressedButtons: pressedButtons,
    bids: [...bids, bidData],
    orderDetails: orderDetails,
    timestamp: bidData.timestamp,
    bidValue: bidData.bidValue,
    timeframe: bidData.timeframe,
    pickupDate: bidData.pickupDate,
    selectedPhoneModel: {
        model: selectedPhoneModel.model,
        screen: selectedPhoneModel.screen
    }
});

};

    const renderItem = ({ item }) => (
        <View style={styles.listItem}>
            <Text style={styles.listText}>{item}</Text>
            <TouchableOpacity onPress={() => handleThreeDotPress(item)}>
                <Text style={styles.dots}>...</Text>
            </TouchableOpacity>
        </View>
    );

    const createTXTFile = async () => {
    // Assuming idx is 1 for now
    const idx = 1;
    // Header and footer for the table
    const tableBorder = '+------------------------+-------------------------------------------------+';
    const header = `| Parameter              | Value                                           |\n${tableBorder}`;

    // Construct the Selected Services rows
    const timeframeservicesRows =  `| ${idx + 1}. Bid Timeframe    : ${timeframe}\n`;
    // Construct the Additional Details row
    const costdetailsRow = `| Additional Details in €: ${cost}\n`;
    

    // Construct the Radius row
    const pickupDateRow = `| Bid Pickup Time Approx     : ${pickupDate ? pickupDate.toISOString().split('T')[0] : 'Not selected'}\n`;

    // Combine all rows and format the table
    let textContent = `
Buzzer Order Details

${tableBorder}
${header}
${timeframeservicesRows}
${tableBorder}
${costdetailsRow}
${tableBorder}
${pickupDateRow}
${tableBorder}
`;

    if (Platform.OS === 'web') {
            const blob = new Blob([textContent], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'Bid_for_Buzzer_Order.txt';
            a.click();
            URL.revokeObjectURL(url);
        } else {
            // Check for permissions and ask if necessary
            const { status } = await Permissions.askAsync(Permissions.WRITE_EXTERNAL_STORAGE);
            if (status !== 'granted') {
                Alert.alert('Permission not granted', 'Unable to save file without storage permissions.');
                return;
            }

            const filename = `${FileSystem.documentDirectory}Bid_for_Buzzer_Order.txt`;

            try {
                await FileSystem.writeAsStringAsync(filename, textContent, { encoding: FileSystem.EncodingType.UTF8 });
                Alert.alert('Success', 'TXT created at ' + filename);
            } catch (err) {
                console.error(err);
                Alert.alert('Error', 'An error occurred while creating the TXT.');
            }
        }
    };
    
return (
        <View style={styles.container}>
            <Text style={styles.title}>Bid Details</Text>
            <FlatList
                data={bids}
                renderItem={renderBid}
                keyExtractor={(item, index) => `bid-${index}`}
                ListHeaderComponent={() => (
                    <View style={styles.rowHeader}>
                        <Text style={[styles.cell, styles.headerCell]}>Status</Text>
                        <Text style={[styles.cell, styles.headerCell]}>Timestamp</Text>
                        <Text style={[styles.cell, styles.headerCell]}>Handy Marke</Text>
                        <Text style={[styles.cell, styles.headerCell]}>Reparatur</Text>
                        <Text style={[styles.cell, styles.headerCell]}>Bemerkung</Text>
                    </View>
                )}
            />
      <TouchableOpacity style={styles.homeButton} >
              <Icon name="laptop" size={24} color="#FFF" />
              <Text style={styles.homeButtonText}>Submit Bid to Client</Text>
            </TouchableOpacity>


            <Text style={styles.title}>Bidders for: {orderDetails}</Text>
            <Text style={styles.subtitle}>From: {screenFrom}</Text>
            <Text style={styles.subtitle}>Order by: {user}</Text>

            <Picker
                selectedValue={timeframe}
                onValueChange={(itemValue) => setTimeframe(itemValue)}
                style={{ height: 50, width: '100%', marginBottom: 10 }}
            >
                <Picker.Item label="Select Timeframe" value={null} />
                <Picker.Item label="Within 24h" value="24h" />
                <Picker.Item label="2-3 days" value="2-3days" />
                <Picker.Item label="3-7 days" value="3-7days" />
                <Picker.Item label="More than 1 week" value="1week+" />
            </Picker>


            <Picker
    selectedValue={cost}
    onValueChange={(itemValue) => setCost(itemValue)}
    style={{ height: 50, width: '100%', marginBottom: 10 }}
>
    <Picker.Item label="Select Cost" value={null} />
    <Picker.Item label="About €5" value="5" />
    <Picker.Item label="About €10" value="10" />
    <Picker.Item label="About €15" value="15" />
    <Picker.Item label="About €20" value="20" />
    <Picker.Item label="About €25" value="25" />
    <Picker.Item label="About €30" value="30" />
    <Picker.Item label="About €35" value="35" />
    <Picker.Item label="About €40" value="40" />
    <Picker.Item label="About €45" value="45" />
    <Picker.Item label="About €50" value="50" />
    <Picker.Item label="About €55" value="55" />
    <Picker.Item label="About €60" value="60" />
    <Picker.Item label="About €65" value="65" />
    <Picker.Item label="About €70" value="70" />
    <Picker.Item label="About €75" value="75" />
    <Picker.Item label="About €80" value="80" />
    <Picker.Item label="About €85" value="85" />
    <Picker.Item label="About €90" value="90" />
    <Picker.Item label="About €95" value="95" />
    <Picker.Item label="About €100" value="100" />
    <Picker.Item label="About €105" value="105" />
    <Picker.Item label="About €110" value="110" />
    <Picker.Item label="About €115" value="115" />
    <Picker.Item label="About €120" value="120" />
    <Picker.Item label="About €125" value="125" />
    <Picker.Item label="About €130" value="130" />
    <Picker.Item label="About €135" value="135" />
    <Picker.Item label="About €140" value="140" />
    <Picker.Item label="About €145" value="145" />
    <Picker.Item label="About €150" value="150" />
    <Picker.Item label="About €155" value="155" />
    <Picker.Item label="About €160" value="160" />
    <Picker.Item label="About €165" value="165" />
    <Picker.Item label="About €170" value="170" />
    <Picker.Item label="About €175" value="175" />
    <Picker.Item label="About €180" value="180" />
    <Picker.Item label="About €185" value="185" />
    <Picker.Item label="About €190" value="190" />
    <Picker.Item label="About €195" value="195" />
    <Picker.Item label="About €200" value="200" />
</Picker>
<Text>Select Pickup Date:</Text>
<Calendar
    onDayPress={handleDayPress}
    minDate={currentDate}
    markedDates={{
        [pickupDate ? pickupDate.toISOString().split('T')[0] : '']: {
            selected: true,
            selectedColor: '#2C3E50'
        }
    }}
/>
            
{pickupDate && <Text>{pickupDate.toISOString().split('T')[0]}</Text>}

{/* Display the user's selections */}
<View style={styles.selectionContainer}>
    <Text>Selected Timeframe: {timeframe}</Text>
    <Text>Selected Cost: €{cost}</Text>
    <Text>Selected Pickup Date: {pickupDate ? pickupDate.toISOString().split('T')[0] : 'Not selected'}</Text>
</View>

        <Text style={styles.subtitle}>Buzz for:</Text>
        <Text style={styles.listText}>Model: {selectedPhoneModel.model}</Text>
        <Text style={styles.listText} >Screen: {selectedPhoneModel.screen}</Text>
        <FlatList
            data={pressedButtons}
            renderItem={({ item, index }) => (
                <Text style={styles.listText}>{index + 1}. {item.buttonName} at {item.timestamp}</Text>
            )}
            keyExtractor={(item, index) => `button-${index}`}
        />
        
        <Text style={styles.subtitle}>Bids:</Text>
        <FlatList
            data={[]}  // You can populate this
            renderItem={renderBidItem}
            keyExtractor={(item, index) => `bid-${index}`}
            ListHeaderComponent={() => (
              <View style={styles.container}>
                <View style={styles.bidHeader}>
                    <Text style={styles.headerText}>Timestamp</Text>
                    <Text style={styles.headerText}>Bidder</Text>
                    <Text style={styles.headerText}>Bid Value</Text>
                </View>
                    <TouchableOpacity style={styles.homeButton} onPress={navigateToHome}>
                <Icon name="home" size={24} color="#FFF" />
                <Text style={styles.homeButtonText}>Home</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.homeButton} onPress={handleBidSubmission}>
              <Icon name="laptop" size={24} color="#FFF" />
              <Text style={styles.homeButtonText}>Submit Bid</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={createTXTFile}>
                <Text style={styles.hyperlinkText}>As Bid: Save as TXT</Text>
            </TouchableOpacity>
            
                </View>
            )}
        />
    </View>
);
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#F6F6F6',
        alignItems: 'center'
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 10,
        color: '#2C3E50'
    },
    subtitle: {
        fontSize: 24,
        fontWeight: '600',
        marginBottom: 10,
        color: '#34495E'
    },
    listText: {
        fontSize: 18,
        color: '#555',
        marginBottom: 5
    },
    bidItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 15,
        marginVertical: 10,
        borderRadius: 10,
        backgroundColor: '#ECF0F1'
    },
    bidText: {
        fontSize: 20,
        color: '#555'
    },
    bidHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 15,
        marginVertical: 10,
        borderBottomWidth: 2,
        borderColor: '#2980B9'
    },
    headerText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#34495E'
    },
    selectionContainer: {
        padding: 15,
        marginVertical: 10,
        borderRadius: 10,
        backgroundColor: '#E0E7FF'
    },
    subtitle: {
        fontSize: 24,
        fontWeight: '600',
        marginBottom: 20,
        color: '#34495E'
    },
    orderText: {
        fontSize: 20,
        color: '#777'
    },
    listItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 15,
        paddingHorizontal: 10,
        marginVertical: 10,
        width: '100%',
        borderRadius: 10,
        backgroundColor: '#ECF0F1'
    },
    listText: {
        fontSize: 20,
        color: '#555'
    },
    dots: {
        fontSize: 28,
        color: '#7F8C8D'
    },
    flatlist: {
        width: '100%'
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
    homeButtonText: {
        color: '#FFF',
        marginLeft: 15,
        fontSize: 20,
        fontWeight: 'bold'
    },
    hyperlinkText: {
        fontSize: 18,
        color: '#3498DB',
        textDecorationLine: 'underline',
        marginTop: 15,
    },
    row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: '#E0E7FF',
    width: '100%',
  },
  rowHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 15,
    backgroundColor: '#2980B9',
    marginBottom: 10
  },
  
  headerCell: {
    color: '#FFF',
    fontWeight: 'bold',
    maxWidth: '20%',
    width: '100%',
  },
  listText: {
    fontSize: 18,
    color: '#555',
    marginBottom: 5
  },
  cell: {
    flex: 1,
    textAlign: 'center',
    fontSize: 16,
    color: '#555',
    marginHorizontal: 5,
    maxWidth: '20%',  // Adjust this value based on the number of cells and content width
    justifyContent: 'center',  // Center content for cells with nested content
    alignItems: 'center'  // Center content horizontally
  },
  buttonText: {
    marginVertical: 2,  // Add a small margin for separation between buttons
    fontWeight: '600'   // Bold the text a little to make it stand out
},
  
});

export default Bidersladen;
