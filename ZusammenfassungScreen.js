import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ActivityIndicator, Animated, Image, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';

import { Picker } from '@react-native-picker/picker';
import SmtpMailer from "react-native-smtp-mailer";
import BuzzScreen from './BuzzScreen'

const ZusammenfassungScreen: React.FC = ({ route, navigation }) => {
  const [radius, setRadius] = useState("5");


    const { pressedButtons , userEnteredDetails, selectedPhoneModel } = route.params;
    const [details, setDetails] = useState(userEnteredDetails || "");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const shimmerAnimation = useRef(new Animated.Value(0)).current;
    const widthAnimation = useRef(new Animated.Value(0)).current;  // New animated value

    useEffect(() => {
        if (isLoading) {
            // Animate shimmer effect
            const shimmerEffect = Animated.loop(
              Animated.sequence([
                Animated.timing(shimmerAnimation, {
                    toValue: 2,
                    duration: 1500,
                    useNativeDriver: true
                }),
                Animated.timing(shimmerAnimation, {
                    toValue: 1,
                    duration: 1500,
                    useNativeDriver: true
                }),
                Animated.timing(shimmerAnimation, {
                    toValue: 0,
                    duration: 2000,
                    useNativeDriver: true
                })
                ])
            );

            // Animate width
            const widthEffect = Animated.loop(
                Animated.sequence([
                    Animated.timing(widthAnimation, {
                        toValue: 1,
                        duration: 2500,
                        useNativeDriver: false
                    }),
                    Animated.timing(widthAnimation, {
                        toValue: 0,
                        duration: 2500,
                        useNativeDriver: false
                    })
                ])
            );

            // Start both animations in parallel
            Animated.parallel([shimmerEffect, widthEffect]).start();
        }
    }, [isLoading]);

    const handleSubmit = async () => {
    setIsLoading(true);

    setTimeout(async () => {
        // Log the details
        console.log({ name, email, phone, details });
        
        // Send the email
      

        // Reset the states and navigate
        setName("");
        setEmail("");
        setPhone("");
        setDetails("");
        setIsLoading(false);
        navigation.navigate('Placed Orders', {
            orderDetails: details,
            pressedButtons: pressedButtons,
            radius: radius,
            selectedPhoneModel: selectedPhoneModel
        });

    }, 7000);
    };

    if (isLoading) {
        const shimmerColor = shimmerAnimation.interpolate({
            inputRange: [0, 0.5, 1],
            outputRange: ['#e1e1e1', '#f2f2f2', '#e1e1e1']
        });

        const animatedWidth = widthAnimation.interpolate({
            inputRange: [0, 1],
            outputRange: ['100%', '30%']
        });

        return (
            <View style={styles.loaderContainer}>
                {[...Array(5)].map((_, index) => (
                    <Animated.View 
                        key={index} 
                        style={{ ...styles.skeleton, backgroundColor: shimmerColor, width: animatedWidth, marginTop: index !== 0 ? 10 : 0 }} 
                    />
                ))}
                <View>
                <Text style={styles.title}>Pressed Buttons:</Text>
                {pressedButtons.map((button, index) => (
                    <Text key={index}>{button}</Text>
                ))}
                <Text style={{ marginTop: 10, fontSize: 16 }}>Type of Phone:</Text>
                <Text>Model: {selectedPhoneModel.model}</Text>
                <Text>Screen: {selectedPhoneModel.screen}</Text>

                <Text style={{ marginTop: 10, fontSize: 16 }}>Additional Details:</Text>
                <Text>{details}</Text>  {/* Show the user-entered details */}
                <Text style={{ marginTop: 10, fontSize: 16 }}>Select Radius:</Text>
                <Text>{radius} km</Text>
                </View>
                <Text style={styles.title}>Zusammenfassung wird Bearbeitet</Text>
                <ActivityIndicator size="large" color="#0000ff" style={{ marginTop: 20 }} />
            </View>
        );
    }

     return (
        <View style={styles.container}>
            <View style={styles.buzzContainer}>
                <Text style={styles.title}>Pressed Buttons:</Text>
                {pressedButtons.map((button, index) => (
                    <Text key={index}>{button}</Text>
                ))}
                <Text style={{ marginTop: 10, fontSize: 16 }}>Type of Phone:</Text>
                <Text>Model: {selectedPhoneModel.model}</Text>
                <Text>Screen: {selectedPhoneModel.screen}</Text>
 
                <Text style={{ marginTop: 10, fontSize: 16 }}>Additional Details:</Text>
                <Text>{details}</Text>  {/* Show the user-entered details */}
                <Text style={{ marginTop: 10, fontSize: 16 }}>Umkreis radius:</Text>
                <Picker // <-- Add this component
            selectedValue={radius}
            style={{ height: 50, width: '100%' }}
            onValueChange={(itemValue) => setRadius(itemValue)}
        >
            <Picker.Item label="5 km" value="5" />
            <Picker.Item label="10 km" value="10" />
            <Picker.Item label="20 km" value="20" />
            <Picker.Item label="50 km" value="50" />
            <Picker.Item label="100 km" value="100" />
        </Picker>
                {/* Google Map Placeholder */}
                <View style={styles.mapContainer}>
                    <Image 
                        style={styles.map}
                        source={{ uri: 'https://maps.googleapis.com/maps/api/staticmap?center=47.6062,-122.3321&zoom=15&size=400x400&key=YOUR_GOOGLE_MAPS_API_KEY' }}
                    />
                    <Text style={styles.placeholderText}>Google Maps Placeholder</Text>
                </View>
            </View>

            <Text style={styles.title}>Zusammenfassung wird Bearbeitet</Text>
            <TextInput placeholder="Your Name" style={styles.input} value={name} onChangeText={setName} />
            <TextInput placeholder="Email Address" style={styles.input} value={email} onChangeText={setEmail} />
            <TextInput placeholder="Phone Number" style={styles.input} value={phone} onChangeText={setPhone} />
            <TextInput placeholder="Additional Details" style={styles.textarea} multiline value={details} onChangeText={setDetails} />
            <TouchableOpacity style={styles.homeButton} onPress={handleSubmit}>
             <Icon name="plane" size={24} color="#FFF" style={styles.buttonIcon} />
             <Text style={styles.buttonText}>Submit Request</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#F6F6F6' // A light grayish background
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 5,
        padding: 10,
        marginBottom: 15
    },
    textarea: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 5,
        padding: 10,
        marginBottom: 15,
        height: 100
    },
    loaderContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    skeleton: {
        height: 20,
        borderRadius: 5
    },
    buzzContainer: {
        flex: 1,
        padding: 20,
        marginBottom: 20,
        borderRadius: 5,
        backgroundColor: '#FFFFFF', // White background
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3
    },
    mapContainer: {
        marginTop: 15,
        alignItems: 'center',
        justifyContent: 'center',
        height: 400,
        borderRadius: 10,
        overflow: 'hidden'  // Clip children
    },
    map: {
        width: '100%',
        height: '100%'
    },
    placeholderText: {
        position: 'absolute',
        zIndex: 1,
        color: 'grey'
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
  homeButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#2980B9', // more vibrant blue
        padding: 15,
        borderRadius: 35,
        marginTop: 20,
    },
});

export default ZusammenfassungScreen;