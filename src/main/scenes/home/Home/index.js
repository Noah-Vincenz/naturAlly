import React, {useEffect, useState,useContext} from 'react';
import {
  Text,
  Image,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  TouchableWithoutFeedback, 
  Keyboard 
} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import {OpenModalTwoButton} from '../util/GoalsScreenModalAlert';
import {getStyles} from './styles';
import {getUserDetailAction} from '../../../state/home/action-creator';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {getAsyncStorage, setAsyncStorage} from '../../../util/StorageHelper';
import moment from 'moment';
import {Linking} from 'react-native';
import Toast, {BaseToast, ErrorToast} from 'react-native-toast-message';
import {MyContext} from '../../../util/Context';


export const HomeScreen = ({navigation}) => {
  const {signOut} = useContext(MyContext);
  const theme = useSelector(state => state.ThemeReducer.theme);
  const {t} = useTranslation();
  const styles = getStyles(theme);
  const [openModalAlertEnabled, setOpenModalAlertEnabled] = useState(false);
  const dispatch = useDispatch();


  const TIMEOUT_DURATION = 5 * 1000; // 5 minutes in milliseconds


  const [lastInteractionTime, setLastInteractionTime] = useState(Date.now());

  
  function handleInteraction() {
    setLastInteractionTime(Date.now());
  }

 
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      const now = Date.now();
      const timeSinceLastInteraction = now - lastInteractionTime;
      if (timeSinceLastInteraction >= TIMEOUT_DURATION) {
        // User has been inactive for too long, log them out
        // Call your logout function here
       Toast.show({
          type: 'customToast',
          text1:"Session Time Out. Please log in again "
           
        });
        // signOut()
      }
    }, TIMEOUT_DURATION);

    
    return () => clearTimeout(timeoutId);
  }, [lastInteractionTime]);

  function handlePress() {
    console.log('Button pressed');
     handleInteraction()
  }


 
  useEffect(() => {
    // Add event listeners to detect user interaction
    // For example:
    handlePress()
    // const mousedownListener = TouchableWithoutFeedback.addEventListener('press', handleInteraction);
    // const keydownListener = Keyboard.addEventListener('keydown', handleInteraction);

    
    return () => {
      // mousedownListener.remove();
      // keydownListener.remove();
    };
  }, []);


  const supportModal = () => {
    setOpenModalAlertEnabled(false);
    if (navigation && navigation.getParent) {
      navigation.getParent().setOptions({tabBarStyle: {display: 'flex'}});
    }
    return () => navigation.getParent()?.setOptions({ tabBarStyle: undefined });
  };

  useEffect(() => {
    console.log("useeffects");
    dispatch(
      getUserDetailAction({}, result => {
        console.log("useeffecthomeresult", result.data);
        if (result && result.data) {
          console.log("useeffecthomeresu", result.data);

          saveUserDetail(result.data);
        }
      }),
    );
    supportModal()
  }, []);

  const saveUserDetail = data => {
    getAsyncStorage('User_data').then(res => {
      const setData = {
        ...res,
        first_name: data.firstName,
        last_name: data.lastName,
        email: data.email,
        phoneNo: data.phoneNumber,
        userId: data._id,
        dob: moment(data.dateOfBirth).format('L'),
        postCode: data.postCode,
      };
      setAsyncStorage('User_data', setData);
    });
  };
  
  // const [startTime, setStartTime] = useState(Date.now());
  // const [timeLeft, setTimeLeft] = useState(1000000); // 5 minutes in seconds

  // useEffect(() => {
  //     const timer = setInterval(() => {
  //         const elapsedSeconds = Math.floor((Date.now() - startTime) / 1000);
  //         const remainingSeconds = Math.max(0, timeLeft - elapsedSeconds);
  //         setTimeLeft(remainingSeconds);
  //       }, 1000);
    
  //       return () => {
  //         clearInterval(timer);
  //       };
  //     }, [startTime]);
  //     console.log("time__++__",timeLeft)
  //     if(timeLeft == 0){
  //       // signOut()
  //       console.log("mhgbgf")
      
  //       Toast.show({
  //         type: 'customToast',
  //         text1: 'Session Time Out',
  //       });

  //     }
  //     const formatTime = (seconds) => {
  //         const minutes = Math.floor(seconds / 60);
  //         const remainingSeconds = seconds % 60;
  //         return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
  //       };
      
        // const handleResetPress = () => {
        //   alert("jbcjbadj")
        //   // setStartTime(Date.now());
        //   // setTimeLeft(1000000);
         
        // };

  return (
    <View style={styles.SafeArea} testID="@HomeScreen"
       onTouchStart = {handlePress}
     >
      <ScrollView>
        <View style={styles.TextAreaContainer}>
          <TextInput
            multiline={true}
            numberOfLines={4}
            style={styles.TextArea}
            placeholder={t('Sun.HomePlaceholder')}
            placeholderTextColor={theme.SECONDARY_TEXT_COLOR}
            textAlignVertical="top"
          />
        </View>
        <View style={styles.buttonToggleContainer}>
          <TouchableOpacity
            style={styles.channelContainer}
            onPress={() => navigation.navigate('Channel')}
          // onPress={() => Linking.openURL('https://www.youtube.com/channel/UCQxtLzG3ckdfsnxd8MDfx2g')}
          >
            <Text style={styles.channelText}>
              {t('Sun.Channel').toUpperCase()}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.eventContainer}
            onPress={() => navigation.navigate('Events')}>
            <Text style={styles.eventText}>
              {t('Drawer.Events').toUpperCase()}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.cardContainer}>
          <View style={styles.innerCardContainer}>
            <View style={styles.imageContainer}>
              <Image
                testID="@Image"
                source={require('resources/img/naturAlly-logo-dark.png')}
                style={styles.image}
              />
            </View>
            <View style={styles.sideContentContainer}>
              <View style={styles.sideInnerContainer}>
                <Text style={styles.textContainer1}>
                  {t('Home.NaturAllyAG')}
                </Text>
                <Text style={styles.textContainer2}>
                  256,031 {t('Home.Followers')}
                </Text>
                <Text style={styles.textContainer3}>
                  {t('Home.Today')} 11:22
                </Text>
              </View>
            </View>
          </View>
          <View style={styles.innerCardContainerTwo} testID="@BottomContainer">
            <Text style={styles.lineContainer1}>
              {t('Home.WelcomeText.Welcome')}{''}
              &nbsp;
              <Text style={styles.specialText}>
                {t('Home.WelcomeText.Ally')}
              </Text>{''}
              &nbsp;
              {t('Home.WelcomeText.LongText')}{''}
              &nbsp;
              <Text style={styles.lineContainer2}>
              
                {t('Home.WelcomeText.Here')}
              </Text>
              .
            </Text>
          </View>
        </View>
      </ScrollView>
      {openModalAlertEnabled && (
        <OpenModalTwoButton
          // buttonColor={{ backgroundColor: theme.PRIMARY_BUTTON_COLOR }}
          navigation={navigation}
          buttonColor={{backgroundColor: theme.TERTIARY_BACKGROUND_COLOR}}
          buttonColor1={{backgroundColor: theme.PINK}}
          headerText={t('Sun.SunPopupHeading')}
          source={require('resources/img/unicef.png')}
          modalText={t('Sun.SunPopupContent')}
          modalAlertEnabled={openModalAlertEnabled}
          setModalAlertEnabled={() => supportModal()}
        />
      )}
     
    </View>
  );
};
