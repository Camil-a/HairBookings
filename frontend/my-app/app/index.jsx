import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import HomePageScreen from '../features/home/screen/hompagescreen';
import CalendarScreen from '../features/calender/screen/CalenderScreen';
import CalendarRenderScreen from '../features/calender/screen/CalendarRenderScreen';
import HairBookRequestScreen from '../features/myStyles/HairBookRequestScreen';
import HairstylistScreen from '../features/users/user/hairstylists/screen/hairstylistScreen';
import Loginscreens from '../features/logins/loginScreens';

const Home = () => {
  return (
    <View style={{ flex: 1 }}>
      {/* <HomePageScreen /> */}
      {/* <CalendarScreen /> */}
      {/* <CalendarRenderScreen /> */}
{/* '      <h1>Welcome to the Home Page</h1> */}
{/* < HairBookRequestScreen /> */}
{/* <HairstylistScreen /> */}
      {/* <Loginscreens /> */}
      <HomePageScreen/>
     <StatusBar style="auto" />
    </View>
  );
};

export default Home;
