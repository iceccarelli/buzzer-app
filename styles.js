import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

const PRIMARY_COLOR = '#232F3E';
const SECONDARY_COLOR = '#999';
const BACKGROUND_COLOR = '#f4f4f4';
const HIGHLIGHT_COLOR = 'green';
const BORDER_COLOR = '#d3d3d3';
const LIGHT_BORDER_COLOR = '#E0E0E0';

const styles = StyleSheet.create({
  // Core components
  container: {
    flex: 1,
    backgroundColor: BACKGROUND_COLOR,
  },
  
  // Search
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: LIGHT_BORDER_COLOR,
    backgroundColor: '#fff'
  },
  textinputStyle: {
    flex: 1,
    marginHorizontal: 10,
    fontSize: 16,
    borderColor: 'gray',
    borderWidth: 1,
    padding: 5,
    color: '#000',
  },
  menuButton: {
    padding: 8
  },
  
  // Dropdown
  dropdown: {
    marginTop: 10,
    backgroundColor: '#fff',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5
  },
  menuItemButton: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: LIGHT_BORDER_COLOR,
  },
  menuItem: {
    fontSize: 16,
    paddingVertical: 10,
    borderBottomColor: LIGHT_BORDER_COLOR,
    borderBottomWidth: 0.5,
    color: PRIMARY_COLOR,
  },
  
  // Pressed buttons view
  pressedButtonsContainer: {
    marginTop: 20,
    padding: 10
  },
  
  // General Text Styles
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: PRIMARY_COLOR,
    marginBottom: 20,
  },
  label: {
    fontSize: 18,
    fontWeight: '600',
    color: SECONDARY_COLOR,
    marginTop: 10,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 5,
  },
  
  // Miscellaneous
  input: {
    height: 50,
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    borderRadius: 5,
    fontSize: 16,
    borderColor: BORDER_COLOR,
    borderWidth: 1,
    marginTop: 8,
  },
  textarea: {
    borderWidth: 1,
    borderColor: BORDER_COLOR,
    borderRadius: 5,
    padding: 10,
    marginBottom: 15,
    height: 100
  },
  button: {
    marginTop: 30,
    backgroundColor: PRIMARY_COLOR,
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
  },
  iconBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: PRIMARY_COLOR,
    padding: 10,
    marginTop: 10,
  },
  iconWithLabel: {
    flexDirection: 'column',
    alignItems: 'center',
    marginHorizontal: 8,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  iconLabel: {
    marginTop: 5,
    color: '#FFF',
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
  },
  settingsList: {
    flex: 1,
    marginTop: 10,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomColor: LIGHT_BORDER_COLOR,
    borderBottomWidth: 1,
  },
  navBar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    marginTop: 70,
    backgroundColor: '#f0f0f0',
  },
  bottomNavBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    padding: 10,
    borderTopWidth: 1,
    borderColor: LIGHT_BORDER_COLOR,
    backgroundColor: '#f0f0f0',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    backgroundColor: BACKGROUND_COLOR,
    borderTopWidth: 1,
    borderTopColor: BORDER_COLOR
  },
  footerButton: {
    padding: 10
  },
});

export default styles;
