import React from 'react';
import { View, Text, FlatList, StyleSheet,TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome'

const BidTableLadenScreen: React.FC = ({ route, navigation }) => {
  const { bids, orderDetails, pressedButtons , screenFrom, user, selectedPhoneModel,acceptedBid } = route.params;

  const determineColor = (item) => {
    return 'green';  // placeholder
  };
  // this is not being displayed from the acceptedBid 11.10.2023
const acceptedTimestamp = acceptedBid ? acceptedBid.timestamp : null;
const acceptedModel = selectedPhoneModel && selectedPhoneModel.model ? selectedPhoneModel.model : null;
const acceptedBidValue = acceptedBid ? acceptedBid.bidValue : null;
const acceptedPickupDate = acceptedBid ? acceptedBid.pickupDate : null;


const handleacknowledgementFromBiderToClient = () => {
    navigation.navigate('AcknowledgementFromBiderToClient', {
        bids: bids,
        orderDetails: orderDetails,
        pressedButtons: pressedButtons,
        screenFrom: screenFrom,
        user: user,
        selectedPhoneModel: selectedPhoneModel,
    });
};


const renderBid = ({ item }) => {
    const timestamp = item.timestamp ? item.timestamp.toString() : "";
    const model = selectedPhoneModel && selectedPhoneModel.model ? selectedPhoneModel.model.toString() : "";
    const bidValue = item.bidValue ? item.bidValue.toString() : "";
    const timeframe = item.timeframe ? item.timeframe.toString() : "";
    const pickupDate = item.pickupDate ? item.pickupDate.toString() : "";



    return (
        <View style={styles.row}>
            <View style={[styles.cell, { backgroundColor: determineColor(item) }]}></View>
            <Text style={styles.cell}>{timestamp}</Text>
            <Text style={styles.cell}>{model}</Text>
            <Text style={styles.cell}>{bidValue}</Text>
            <Text style={styles.cell}>{timeframe}</Text>
            <View style={styles.cell}>
                {pressedButtons.map((button, index) => (
                    <Text key={index} style={styles.buttonText}>
                        {`${index + 1}. ${button.buttonName || "Unknown Button"} at ${button.timestamp || "Unknown Time"}`}
                    </Text>
                ))}
            </View>
            <Text style={styles.cell}>{orderDetails || 'No Details'}</Text>
            <Text style={styles.cell}>{pickupDate}</Text>
        </View>
    );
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
            <Text style={[styles.cell, styles.headerCell]}>Value in $</Text>
            <Text style={[styles.cell, styles.headerCell]}>Timeframe</Text>
            <Text style={[styles.cell, styles.headerCell]}>Reparatur</Text>
            <Text style={[styles.cell, styles.headerCell]}>Bemerkung</Text>
            <Text style={[styles.cell, styles.headerCell]}>Pickup Date</Text> 
          </View>
        )}
      />
      <TouchableOpacity style={styles.homeButton} onPress={handleacknowledgementFromBiderToClient}>
              <Icon name="laptop" size={24} color="#FFF" />
              <Text style={styles.homeButtonText}>Submit Bid to Client</Text>
            </TouchableOpacity>
    {acceptedBid && (
    <View style={styles.row}>
      <View style={[styles.cell, { backgroundColor: determineColor(acceptedBid) }]}></View>
      <Text style={styles.cell}>{acceptedTimestamp}</Text>
      <Text style={styles.cell}>{acceptedModel}</Text>
      <Text style={styles.cell}>{acceptedBidValue}</Text>
      <Text style={styles.cell}>{acceptedPickupDate}</Text>
    </View>
)}

    </View>
    
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F6F6F6'
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#2C3E50'
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: '#E0E7FF'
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
    maxWidth: '12%'  // Ensure header cells are also consistent with normal cells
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
    maxWidth: '12%',  // Adjust this value based on the number of cells and content width
    justifyContent: 'center',  // Center content for cells with nested content
    alignItems: 'center'  // Center content horizontally
  },
  buttonText: {
    marginVertical: 2,  // Add a small margin for separation between buttons
    fontWeight: '600'   // Bold the text a little to make it stand out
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
});

export default BidTableLadenScreen;
