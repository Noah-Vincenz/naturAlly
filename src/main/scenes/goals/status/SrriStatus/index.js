import React, { useEffect, useState } from 'react';
import { Text, View, TouchableOpacity, ActivityIndicator, ScrollView, Image } from 'react-native';
import { Dimensions } from "react-native";
import { Slider } from '@miblanchard/react-native-slider';
import { formatAmount } from 'src/util/HelperFunctions';
import { FlatList, TextInput } from 'react-native-gesture-handler';
import { getAsyncStorage } from 'src/util/StorageHelper';
import Accordion from 'react-native-collapsible/Accordion';
import Icon from 'react-native-vector-icons/dist/FontAwesome';
import DropDownPicker from 'react-native-dropdown-picker';
import { useSelector } from 'react-redux';
import { getStyles } from "./styles";
import { useTranslation } from 'react-i18next';
import { srriEnum } from '../../util/GoalsCalculationUtil';
import { FONT_FAMILY_NETTO_PRO } from "resources/styles/fontfamily.js";
import { FONT_SIZE_SMALL } from 'resources/styles/typography';
import Button from '../../../components/Button';
import { WHITE_DARK, PINK } from "resources/styles/colours";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

const getValueTextInputChange = (numberAsText) => {
  let numberWithoutCommas = numberAsText.replaceAll(",", "").replaceAll(".", "");
  return formatAmount(Number(numberWithoutCommas)); // using Number() to remove leading zeros
};

export function SrriStatus({ navigation, route }) {
  const { t } = useTranslation();
  const theme = useSelector((state) => state.ThemeReducer.theme)
  const styles = getStyles(theme)
  const { nextScreen } = route.params;
  const [isLoading, setLoading] = useState(true);
  const [netIncome, setNetIncome] = useState(3600); // TODO: taken from DB (or if possible calculate from open banking API AI)
  const [activeSections, setActiveSections] = useState([false, false, false, false]);
  const [sections, setSections] = useState([
    {
      title: t("Goals.Status.srriEnum.monthlyNetIncome"),
      'index': 0,
      content:[]
    },
    {
      title: t("Goals.Status.srriEnum.liquidAssets"),
      type: srriEnum.ASSETS_SRRI_1_2,
      'index': 1,
      explanation: t("Goals.Status.srri1_2Explanation"),
      overallValue: 0, // TODO: taken from DB (or if possible calculate from open banking API AI)
      content: []
    },
    {
      title: t("Goals.Status.srriEnum.plannableAssets"),
      type: srriEnum.ASSETS_SRRI_3,
      'index': 2,
      explanation: t("Goals.Status.srri3Explanation"),
      overallValue: 0, // TODO: taken from DB (or if possible calculate from open banking API AI)
      content: []
    },
    {
      title: t("Goals.Status.srriEnum.individualAssets"),
      type: srriEnum.ASSETS_SRRI_3_7,
      'index': 3,
      explanation: t("Goals.Status.srri3_7Explanation"),
      overallValue: 0, // TODO: taken from DB (or if possible calculate from open banking API AI)
      content: []
    }
  ]);
  const [dropDownItems, setDropDownItems] = useState([
    [ 
      {label: t("Goals.Status.cash"), value: t("Goals.Status.cash"), textStyle: styles.unselectedDropDownItemText},
      {label: t("Goals.Status.currentAccount"), value: t("Goals.Status.currentAccount"), textStyle: styles.unselectedDropDownItemText},
      {label: t("Goals.Status.fixedTermDeposits"), value: t("Goals.Status.fixedTermDeposits"), textStyle: styles.unselectedDropDownItemText},
      {label: t("Goals.Status.creditCard"), value: t("Goals.Status.creditCard"), textStyle: styles.unselectedDropDownItemText},
      {label: t("Goals.Status.overdraft"), value: t("Goals.Status.overdraft"), textStyle: styles.unselectedDropDownItemText},
      {label: t("Goals.Status.personalLoans"), value: t("Goals.Status.personalLoans"), textStyle: styles.unselectedDropDownItemText},
      {label: t("Goals.Status.moneyMarketFunds"), value: t("Goals.Status.moneyMarketFunds"), textStyle: styles.unselectedDropDownItemText},
      {label: t("Goals.Status.shortTermBondFunds"), value: t("Goals.Status.shortTermBondFunds"), textStyle: styles.unselectedDropDownItemText},
      {label: t("Goals.Status.otherMaxSrri2"), value: t("Goals.Status.otherMaxSrri2"), textStyle: styles.unselectedDropDownItemText}
    ],
    [
      {label: t("Goals.Status.bonds"), value: t("Goals.Status.bonds"), textStyle: styles.unselectedDropDownItemText},
      {label: t("Goals.Status.bondOrPensionFunds"), value: t("Goals.Status.bondOrPensionFunds"), textStyle: styles.unselectedDropDownItemText},
      {label: t("Goals.Status.shortTermBondFunds"), value: t("Goals.Status.shortTermBondFunds"), textStyle: styles.unselectedDropDownItemText},
      {label: t("Goals.Status.otherMaxSrri3"), value: t("Goals.Status.otherMaxSrri3"), textStyle: styles.unselectedDropDownItemText}
    ],
    [
      {label: t("Goals.Status.mixedFunds"), value: t("Goals.Status.mixedFunds"), textStyle: styles.unselectedDropDownItemText},
      {label: t("Goals.Status.equityFunds"), value: t("Goals.Status.equityFunds"), textStyle: styles.unselectedDropDownItemText},
      {label: t("Goals.Status.otherFunds"), value: t("Goals.Status.otherFunds"), textStyle: styles.unselectedDropDownItemText},
      {label: t("Goals.Status.otherMaxSrri4"), value: t("Goals.Status.otherMaxSrri4"), textStyle: styles.unselectedDropDownItemText}
    ]
  ]);

  const updateSections = (activeSectionsIn) => { 
    // console.log("0-0-0-0-0-0",activeSectionsIn)
    // close open drown down pickers before closing active section
    activeSectionsIn.forEach(activeSection => {
      if (activeSection != 0) { // no drop down pickers in section 0
        sections[activeSection].content.forEach(contentElem => {
          contentElem.open = false;
        });
      }
    });
    // update active accordion sections
    setActiveSections(activeSectionsIn);
  }

  useEffect(() => {
    getAsyncStorage('currentSrriStatus')
    .then((currentSrriStatusFromStorage) => {
      console.log("====>currentSrriStatus",currentSrriStatusFromStorage);
      if (currentSrriStatusFromStorage != null) {
        setSections(currentSrriStatusFromStorage);
        getAsyncStorage('currentIncome')
        .then((currentIncomeFromStorage) => {
          if (currentIncomeFromStorage != null) {
            setNetIncome(currentIncomeFromStorage);
          }
        });
      }
      setLoading(false);
    });
  }, []);

  // render components 
  const renderHeader = (section) => {
    if(section.index === 0){
      return (
        <View>
           <Text style={{color:'white',display:'none'}}>.</Text>
       </View>
      )
    }
    else {
      return (
        <View style={styles.sectionHeader}>
          <View style={styles.sectionHeaderInner}>
              <View style={{width:wp('80%') }}>
                  <Text style={styles.sectionHeaderTitleText}>{section.title}</Text> 
                  <Text style={styles.sectionHeaderTitleText2}>{getValueTextInputChange(section.overallValue.toString())} €</Text>         
              </View>
              <View style={[styles.sectionHeaderIcon]}>
              {activeSections.includes(section.index) ? ( // change to up arrow if item is opened
                <Image 
                  source={require('resources/img/icon-down.png')}
                  style={{
                    width:wp('6%'),
                    height:wp('6%')
                  }}
                />
              ) : (
                <Image 
                source={require('resources/img/icon-right.png')}
                style={{
                  width:wp('6%'),
                  height:wp('6%')
                }}
                />
              )}
            </View>
          </View>
        </View>
      );
    }  
  };

  const renderContent = (section) => {
    return (
      <View>
          <View style={styles.statusView}>
            <View style={styles.explanationTextView}>
              <Text style={styles.explanationText}>{section.explanation}</Text>
            </View>
            <FlatList 
              style={styles.sectionContent}
              data={section.content}
              scrollEnabled={false}
              keyExtractor={(item, index) => `list-item-${index}`}
              renderItem={({item}) => 
                <View>
                  <View style={styles.assetView}>
                    <View style={styles.dropDownPickerView}>
                      <DropDownPicker
                        open={sections[section.index].content[item.index].open}
                        value={sections[section.index].content[item.index].type.label}
                        //listMode="SCROLLVIEW"
                        style={styles.dropDownStyle}
                        scrollViewProps={{ // only works for Android
                          persistentScrollbar: true
                        }}
                        items={dropDownItems[section.index]}
                        maxHeight={Dimensions.get("window").height / 8} // same as assetBodyView height
                        dropDownStyle={styles.dropDownDropDownStyle}
                        containerStyle={styles.dropDownContainerStyle}
                        itemStyle={styles.dropDownItem}
                        dropDownContainerStyle={styles.dropDownContainerBoxStyle}
                        onPress={() => {
                          // CLOSE (IF OPEN) OR OPEN (IF CLOSE) DROP DOWN PICKER
                          // 1. Make a shallow copy of the sections
                          let sectionsCopy = [...sections];
                          // 2. Make a shallow copy of the item you want to mutate
                          let itemCopy = {...sectionsCopy[section.index].content[item.index]};
                          // 3. Mutate the item
                          var bool = sections[section.index].content[item.index].open;
                          itemCopy.open = !bool;
                          // 4. Put item back into our array (copy)
                          sectionsCopy[section.index].content[item.index] = itemCopy;
                          // 5. Set the state to our new copy
                          setSections(sectionsCopy);
                        }}
                        labelStyle={styles.selectedDropDownItemText}
                        onSelectItem={newSelectedItemType => {
                          console.log('changing dropdownpicker item')
                          // 1. Make a shallow copy of the sections
                          let sectionsCopy = [...sections];
                          // 2. Make a shallow copy of the item you want to mutate
                          let itemCopy = {...sectionsCopy[section.index].content[item.index]};
                          // 3. Mutate the item
                          itemCopy.type = newSelectedItemType;
                          const itemTitle = itemCopy.type == '' ? dropDownItems[itemCopy.index + 1][0].value : itemCopy.type.label;
                          if ((itemTitle == t("Goals.Status.creditCard") || itemTitle == t("Goals.Status.overdraft") || itemTitle == t("Goals.Status.personalLoans")) && itemCopy.value > 0) {
                            console.log(`Item has been updated to be either ${t("Goals.Status.creditCard")}, ${t("Goals.Status.overdraft")}, or ${t("Goals.Status.personalLoans")} so we are negating the amount`);
                            itemCopy.value = -itemCopy.value;
                            console.log('Amount is now ' + itemCopy.value);
                          } else if ((itemTitle != t("Goals.Status.creditCard") && itemTitle != t("Goals.Status.overdraft") && itemTitle != t("Goals.Status.personalLoans")) && itemCopy.value < 0) {
                            console.log('Item has been updated to be a positive income so we are making the amount positive');
                            itemCopy.value = -itemCopy.value;
                            console.log('Amount is now ' + itemCopy.value);
                          }
                          // 4. Put item back into our array (copy)
                          sectionsCopy[section.index].content[item.index] = itemCopy;
                          // 5. Set the state to our new copy
                          setSections(sectionsCopy);
                        }}
                        selectedLabelStyle={styles.selectedLabelStyle}
                        arrowColor={theme.RED_MARS}
                        theme={"DARK"}
                      />
                    </View>
                    <View style={styles.assetBodyView}>
                      <View style={styles.assetContentView}>
                        <TextInput style={styles.assetTitleTextInputView}
                          placeholder={t("Goals.Status.placeHolderDescription")}
                          placeholderTextColor={theme.TERTIARY_TEXT_COLOR}
                          value={sections[section.index].content[item.index].name}
                          onChangeText={newName => {
                            // 1. Make a shallow copy of the sections
                            let sectionsCopy = [...sections];
                            // 2. Make a shallow copy of the item you want to mutate
                            let itemCopy = {...sectionsCopy[section.index].content[item.index]};
                            // 3. Mutate the item
                            itemCopy.name = newName;
                            // 4. Put item back into our array (copy)
                            sectionsCopy[section.index].content[item.index] = itemCopy;
                            // 5. Set the state to our new copy
                            setSections(sectionsCopy);
                          }}
                        />
                        <TextInput style={styles.assetValueTextInputView}
                          keyboardType='numeric'
                          maxLength={8}
                          placeholderText={'0'}
                          placeholderTextColor={theme.TERTIARY_TEXT_COLOR}
                          value={getValueTextInputChange(item.value.toString())}
    
                          onChangeText={numberAsText => {
                            // UPDATE SINGLE ITEM VALUE
                            // 1. Make a shallow copy of the sections
                            let sectionsCopy = [...sections];
                            // 2. Make a shallow copy of the item you want to mutate
                            let itemCopy = {...sectionsCopy[section.index].content[item.index]};
                            // 3. Mutate the item
                            itemCopy.value = Number(numberAsText.replaceAll(",", "").replaceAll(".", "")); // getValueTextInputChange(numberAsText);
                            const itemTitle = itemCopy.type == '' ? dropDownItems[itemCopy.index + 1][0].value : itemCopy.type.label;
                            if ((itemTitle == 'Kreditkarte' || itemTitle == 'Überziehung' || itemTitle == 'Privatdarlehen') && itemCopy.value > 0) {
                              console.log('Item has been updated to be either Kreditkarte, Überziehung, or Privatdarlehen so we are negating the amount');
                              itemCopy.value = -itemCopy.value;
                              console.log('Amount is now ' + itemCopy.value);
                            }
                            // 4. Put item back into our array (copy)
                            sectionsCopy[section.index].content[item.index] = itemCopy;
                            // 5. Set the state to our new copy
                            setSections(sectionsCopy);
                            // 6. Update overall value
                            let content = sections[section.index].content;
                            sectionsCopy[section.index].overallValue = content.map(it => it.value).reduce((x, y) => x + y);
                            setSections(sectionsCopy);
                          }}
                        />
                      </View>

                    </View>
                    <TouchableOpacity style={styles.removeAssetButton} onPress={() => {
                        // REMOVE AFFECTED ITEM
                        // 1. Make a shallow copy of the sections
                        let sectionsCopy = [...sections];
                        // 2. Make a shallow copy of the content you want to mutate
                        let contentCopy = sectionsCopy[section.index].content;
                        console.log(item.index);
                        console.log(sectionsCopy[section.index].content);
                        // 3. Mutate the content
                        // 3.1 remove item
                        let mutatedContent = contentCopy.filter((_it, index) => index !== item.index);
                        // 3.2 update indices
                        var i = 0;
                        mutatedContent.forEach(item => {
                          item.index = i;
                          i = i + 1;
                        });
                        // 4. Put content back into our array (copy)
                        sectionsCopy[section.index].content = mutatedContent;
                        // 5. Set the state to our new copy
                        setSections(sectionsCopy);
                        // 6. Update overall value
                        let content = sections[section.index].content;
                        sectionsCopy[section.index].overallValue = content.map(it => it.value).reduce((x, y) => x + y, 0);
                        setSections(sectionsCopy);
                      }}>
                        <Text style={styles.removeAssetButtonText}>{t("Goals.Status.removeElement")}</Text>
                      </TouchableOpacity>
                  </View>
                </View>
              }
            />
            <TouchableOpacity style={styles.addAssetButton} onPress={() => {
              // 1. Make a shallow copy of the sections
              let sectionsCopy = [...sections];
              // 2. Make a shallow copy of the content you want to mutate
              let contentCopy = sectionsCopy[section.index].content;
              // 3. Add the item
              contentCopy.push(
                {
                  'index': contentCopy.length,
                  type: '',
                  name: '',
                  value: 0,
                  open: false
                }
              )
              // 4. Put item back into our array (copy)
              sectionsCopy[section.index].content = contentCopy;
              // 5. Set the state to our new copy
              setSections(sectionsCopy);
            }}>
              <Text style={styles.addAssetButtonText}>{t("Goals.Status.addAnotherElement")}</Text>
            </TouchableOpacity>
          </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView>
      {isLoading ? <ActivityIndicator size='large' style={styles.activityIndicator}/> : (
        <View contentContainerStyle={{flexGrow: 1}} keyboardShouldPersistTaps='handled' style={styles.mainContainer}>
         <View style={{
           width:'93%',
           alignSelf:'center',
           marginTop:'5%'
          }}
         > 
           <Text style={{
             color:theme.PRIMARY_TEXT_COLOR,
             fontFamily:FONT_FAMILY_NETTO_PRO,
             fontSize:FONT_SIZE_SMALL
           }}>Net income p.m.</Text>
         </View>
         <View style={styles.sliderView}>
            <Slider
              value={netIncome}
              onValueChange={sliderPosition => {
                setNetIncome(sliderPosition);
              }}
              minimumValue={0}
              maximumValue={15000}
              thumbTintColor={PINK}
              sliderThumbStyle={{
                
              }}
              step={500}
              thumbStyle={styles.sliderThumbStyle}
              containerStyle={{
                width:'90%',
                alignSelf:'center',
              }} 
              trackStyle={{
                height:'18%'
              }}
              minimumTrackTintColor={PINK}
              maximumTrackTintColor={theme.PRIMARY_BORDER_COLOR}
            />
            <View style={{ flexDirection:'row',width:'90%',alignSelf:'center',position:'relative',top:'-2%'}}>
              <View>
                <Text style={{color:theme.PRIMARY_TEXT_COLOR,fontFamily:FONT_FAMILY_NETTO_PRO}}>
                { formatAmount(Number(netIncome)) } €</Text>
              </View>
              <View style={{marginLeft:'44%'}}>
                <Text style={{color:theme.PRIMARY_TEXT_COLOR,fontFamily:FONT_FAMILY_NETTO_PRO,opacity:0.6}}>Liquid assets (SRRI 1-2)</Text>
              </View>
            </View>
          </View>

          <View style={{width:'93%',alignSelf:'center',marginTop:'5%'}}>
            <Text style={{color:theme.PRIMARY_TEXT_COLOR,fontFamily:FONT_FAMILY_NETTO_PRO,fontSize:FONT_SIZE_SMALL}}>My assets</Text>
          </View>

          <Accordion
            containerStyle={styles.accordion}
            sections={sections}
            activeSections={activeSections}
            renderHeader={renderHeader}
            renderContent={renderContent}
            onChange={updateSections}
          ></Accordion>
          <View style={styles.continueButton} >
          <Button
            backgroundColor={PINK}
            btnTitle={ "CONTINUE"}
            navigation={navigation}
            onPressData={() =>
              navigation.navigate(t("Goals.Screens.StatusContinued"), {
                nextScreen: nextScreen,
                netIncome: netIncome,
                srriData: sections
              })
            }
            btnTextColor={theme.PRIMARY_TEXT_COLOR}
            fontSize={FONT_SIZE_SMALL}
            fontFamily={FONT_FAMILY_NETTO_PRO}
          />
          </View>
        </View>
      )}
      </ScrollView>
    </View>
  );
}














// import React, { useEffect, useState } from 'react';
// import { Text, View, TouchableOpacity, ActivityIndicator } from 'react-native';
// import { Dimensions } from "react-native";
// import { Slider } from '@miblanchard/react-native-slider';
// import { formatAmount } from 'src/util/HelperFunctions';
// import { FlatList, TextInput } from 'react-native-gesture-handler';
// import { getAsyncStorage } from 'src/util/StorageHelper';
// import Accordion from 'react-native-collapsible/Accordion';
// import Icon from 'react-native-vector-icons/dist/FontAwesome';
// import DropDownPicker from 'react-native-dropdown-picker';
// import { useSelector } from 'react-redux';
// import { getStyles } from "./styles";
// import { useTranslation } from 'react-i18next';
// import { srriEnum } from '../../util/GoalsCalculationUtil';

// const getValueTextInputChange = (numberAsText) => {
//   let numberWithoutCommas = numberAsText.replaceAll(",", "").replaceAll(".", "");
//   return formatAmount(Number(numberWithoutCommas)); // using Number() to remove leading zeros
// };

// export function SrriStatus({ navigation, route }) {
//   const { t } = useTranslation();
//   const theme = useSelector((state) => state.ThemeReducer.theme)
//   const styles = getStyles(theme)
//   const { nextScreen } = route.params;
//   const [isLoading, setLoading] = useState(true);
//   const [netIncome, setNetIncome] = useState(3600); // TODO: taken from DB (or if possible calculate from open banking API AI)
//   const [activeSections, setActiveSections] = useState([false, false, false, false]);
//   const [sections, setSections] = useState([
//     {
//       title: t("Goals.Status.srriEnum.monthlyNetIncome"),
//       'index': 0
//     },
//     {
//       title: t("Goals.Status.srriEnum.liquidAssets"),
//       type: srriEnum.ASSETS_SRRI_1_2,
//       'index': 1,
//       explanation: t("Goals.Status.srri1_2Explanation"),
//       overallValue: 0, // TODO: taken from DB (or if possible calculate from open banking API AI)
//       content: []
//     },
//     {
//       title: t("Goals.Status.srriEnum.plannableAssets"),
//       type: srriEnum.ASSETS_SRRI_3,
//       'index': 2,
//       explanation: t("Goals.Status.srri3Explanation"),
//       overallValue: 0, // TODO: taken from DB (or if possible calculate from open banking API AI)
//       content: []
//     },
//     {
//       title: t("Goals.Status.srriEnum.individualAssets"),
//       type: srriEnum.ASSETS_SRRI_3_7,
//       'index': 3,
//       explanation: t("Goals.Status.srri3_7Explanation"),
//       overallValue: 0, // TODO: taken from DB (or if possible calculate from open banking API AI)
//       content: []
//     }
//   ]);
//   const [dropDownItems, setDropDownItems] = useState([
//     [ 
//       {label: t("Goals.Status.cash"), value: t("Goals.Status.cash"), textStyle: styles.unselectedDropDownItemText},
//       {label: t("Goals.Status.currentAccount"), value: t("Goals.Status.currentAccount"), textStyle: styles.unselectedDropDownItemText},
//       {label: t("Goals.Status.fixedTermDeposits"), value: t("Goals.Status.fixedTermDeposits"), textStyle: styles.unselectedDropDownItemText},
//       {label: t("Goals.Status.creditCard"), value: t("Goals.Status.creditCard"), textStyle: styles.unselectedDropDownItemText},
//       {label: t("Goals.Status.overdraft"), value: t("Goals.Status.overdraft"), textStyle: styles.unselectedDropDownItemText},
//       {label: t("Goals.Status.personalLoans"), value: t("Goals.Status.personalLoans"), textStyle: styles.unselectedDropDownItemText},
//       {label: t("Goals.Status.moneyMarketFunds"), value: t("Goals.Status.moneyMarketFunds"), textStyle: styles.unselectedDropDownItemText},
//       {label: t("Goals.Status.shortTermBondFunds"), value: t("Goals.Status.shortTermBondFunds"), textStyle: styles.unselectedDropDownItemText},
//       {label: t("Goals.Status.otherMaxSrri2"), value: t("Goals.Status.otherMaxSrri2"), textStyle: styles.unselectedDropDownItemText}
//     ],
//     [
//       {label: t("Goals.Status.bonds"), value: t("Goals.Status.bonds"), textStyle: styles.unselectedDropDownItemText},
//       {label: t("Goals.Status.bondOrPensionFunds"), value: t("Goals.Status.bondOrPensionFunds"), textStyle: styles.unselectedDropDownItemText},
//       {label: t("Goals.Status.shortTermBondFunds"), value: t("Goals.Status.shortTermBondFunds"), textStyle: styles.unselectedDropDownItemText},
//       {label: t("Goals.Status.otherMaxSrri3"), value: t("Goals.Status.otherMaxSrri3"), textStyle: styles.unselectedDropDownItemText}
//     ],
//     [
//       {label: t("Goals.Status.mixedFunds"), value: t("Goals.Status.mixedFunds"), textStyle: styles.unselectedDropDownItemText},
//       {label: t("Goals.Status.equityFunds"), value: t("Goals.Status.equityFunds"), textStyle: styles.unselectedDropDownItemText},
//       {label: t("Goals.Status.otherFunds"), value: t("Goals.Status.otherFunds"), textStyle: styles.unselectedDropDownItemText},
//       {label: t("Goals.Status.otherMaxSrri4"), value: t("Goals.Status.otherMaxSrri4"), textStyle: styles.unselectedDropDownItemText}
//     ]
//   ]);

//   const updateSections = (activeSectionsIn) => { 
//     // close open drown down pickers before closing active section
//     activeSectionsIn.forEach(activeSection => {
//       if (activeSection != 0) { // no drop down pickers in section 0
//         sections[activeSection].content.forEach(contentElem => {
//           contentElem.open = false;
//         });
//       }
//     });
//     // update active accordion sections
//     setActiveSections(activeSectionsIn);
//   }

//   useEffect(() => {
//     getAsyncStorage('currentSrriStatus')
//     .then((currentSrriStatusFromStorage) => {
//       console.log("====>currentSrriStatus",currentSrriStatusFromStorage);
//       if (currentSrriStatusFromStorage != null) {
//         setSections(currentSrriStatusFromStorage);
//         getAsyncStorage('currentIncome')
//         .then((currentIncomeFromStorage) => {
//           if (currentIncomeFromStorage != null) {
//             setNetIncome(currentIncomeFromStorage);
//           }
//         });
//       }
//       setLoading(false);
//     });
//   }, []);

//   // render components 
//   const renderHeader = (section) => {
//     return (
//       <View style={styles.sectionHeader}>
//         <View>
//           <Text style={styles.sectionHeaderTitleText}>{section.title}</Text>
//           <Text style={styles.sectionHeaderAmountText}>{section.index == 0 ? formatAmount(Number(netIncome)) : getValueTextInputChange(section.overallValue.toString())} €</Text>
//         </View>
        // <View style={styles.sectionHeaderIcon}>
        //   {activeSections.includes(section.index) ? ( // change to up arrow if item is opened
        //     <Icon
        //       name='chevron-up'
        //       color={theme.PRIMARY_TEXT_COLOR}
        //       size={20}
        //       style={{backgroundColor: theme.PRIMARY_BACKGROUND_COLOR}}
        //     />
        //   ) : (
        //     <Icon
        //       name='chevron-down'
        //       color={theme.PRIMARY_TEXT_COLOR}
        //       size={20}
        //       style={{backgroundColor: theme.PRIMARY_BACKGROUND_COLOR}}
        //     />
        //   )}
        // </View>
//       </View>
//     );
//   };

//   const renderContent = (section) => {
//     return (
//       <View>
//         {section.index == 0 ? (
//           <View style={styles.sliderView}>
//             <Slider
//               value={netIncome}
//               onValueChange={sliderPosition => {
//                 setNetIncome(sliderPosition);
//               }}
//               minimumValue={0}
//               maximumValue={15000}
//               thumbTintColor={theme.RED_MARS}
//               step={500}
//               thumbStyle={styles.sliderThumbStyle}
//             />
//           </View>
//         ) : (
//           <View style={styles.statusView}>
//             <View style={styles.explanationTextView}>
//               <Text style={styles.explanationText}>{section.explanation}</Text>
//             </View>
//             <FlatList 
//               style={styles.sectionContent}
//               data={section.content}
//               scrollEnabled={false}
//               keyExtractor={(item, index) => `list-item-${index}`}
//               renderItem={({item}) => 
//                 <View>
//                   <View style={styles.assetView}>
//                     <View style={styles.dropDownPickerView}>
//                       <DropDownPicker
//                         open={sections[section.index].content[item.index].open}
//                         value={sections[section.index].content[item.index].type.label}
//                         listMode="SCROLLVIEW"
//                         style={styles.dropDownStyle}
//                         scrollViewProps={{ // only works for Android
//                           persistentScrollbar: true
//                         }}
//                         items={dropDownItems[section.index]}
//                         maxHeight={Dimensions.get("window").height / 8} // same as assetBodyView height
//                         dropDownStyle={styles.dropDownDropDownStyle}
//                         containerStyle={styles.dropDownContainerStyle}
//                         itemStyle={styles.dropDownItem}
//                         onPress={() => {
//                           // CLOSE (IF OPEN) OR OPEN (IF CLOSE) DROP DOWN PICKER
//                           // 1. Make a shallow copy of the sections
//                           let sectionsCopy = [...sections];
//                           // 2. Make a shallow copy of the item you want to mutate
//                           let itemCopy = {...sectionsCopy[section.index].content[item.index]};
//                           // 3. Mutate the item
//                           var bool = sections[section.index].content[item.index].open;
//                           itemCopy.open = !bool;
//                           // 4. Put item back into our array (copy)
//                           sectionsCopy[section.index].content[item.index] = itemCopy;
//                           // 5. Set the state to our new copy
//                           setSections(sectionsCopy);
//                         }}
//                         labelStyle={styles.selectedDropDownItemText}
//                         onSelectItem={newSelectedItemType => {
//                           console.log('changing dropdownpicker item')
//                           // 1. Make a shallow copy of the sections
//                           let sectionsCopy = [...sections];
//                           // 2. Make a shallow copy of the item you want to mutate
//                           let itemCopy = {...sectionsCopy[section.index].content[item.index]};
//                           // 3. Mutate the item
//                           itemCopy.type = newSelectedItemType;
//                           const itemTitle = itemCopy.type == '' ? dropDownItems[itemCopy.index + 1][0].value : itemCopy.type.label;
//                           if ((itemTitle == t("Goals.Status.creditCard") || itemTitle == t("Goals.Status.overdraft") || itemTitle == t("Goals.Status.personalLoans")) && itemCopy.value > 0) {
//                             console.log(`Item has been updated to be either ${t("Goals.Status.creditCard")}, ${t("Goals.Status.overdraft")}, or ${t("Goals.Status.personalLoans")} so we are negating the amount`);
//                             itemCopy.value = -itemCopy.value;
//                             console.log('Amount is now ' + itemCopy.value);
//                           } else if ((itemTitle != t("Goals.Status.creditCard") && itemTitle != t("Goals.Status.overdraft") && itemTitle != t("Goals.Status.personalLoans")) && itemCopy.value < 0) {
//                             console.log('Item has been updated to be a positive income so we are making the amount positive');
//                             itemCopy.value = -itemCopy.value;
//                             console.log('Amount is now ' + itemCopy.value);
//                           }
//                           // 4. Put item back into our array (copy)
//                           sectionsCopy[section.index].content[item.index] = itemCopy;
//                           // 5. Set the state to our new copy
//                           setSections(sectionsCopy);
//                         }}
//                         selectedLabelStyle={styles.selectedLabelStyle}
//                         arrowColor={theme.RED_MARS}
//                         theme={"DARK"}
//                       />
//                     </View>
//                     <View style={styles.assetBodyView}>
//                       <View style={styles.assetContentView}>
//                         <TextInput style={styles.assetTitleTextInputView}
//                           placeholder={t("Goals.Status.placeHolderDescription")}
//                           placeholderTextColor={theme.TERTIARY_TEXT_COLOR}
//                           value={sections[section.index].content[item.index].name}
//                           onChangeText={newName => {
//                             // 1. Make a shallow copy of the sections
//                             let sectionsCopy = [...sections];
//                             // 2. Make a shallow copy of the item you want to mutate
//                             let itemCopy = {...sectionsCopy[section.index].content[item.index]};
//                             // 3. Mutate the item
//                             itemCopy.name = newName;
//                             // 4. Put item back into our array (copy)
//                             sectionsCopy[section.index].content[item.index] = itemCopy;
//                             // 5. Set the state to our new copy
//                             setSections(sectionsCopy);
//                           }}
//                         />
//                         <TextInput style={styles.assetValueTextInputView}
//                           keyboardType='numeric'
//                           maxLength={8}
//                           placeholder={'0'}
//                           placeholderTextColor={theme.TERTIARY_TEXT_COLOR}
//                           value={getValueTextInputChange(item.value.toString())}
//                           onChangeText={numberAsText => {
//                             // UPDATE SINGLE ITEM VALUE
//                             // 1. Make a shallow copy of the sections
//                             let sectionsCopy = [...sections];
//                             // 2. Make a shallow copy of the item you want to mutate
//                             let itemCopy = {...sectionsCopy[section.index].content[item.index]};
//                             // 3. Mutate the item
//                             itemCopy.value = Number(numberAsText.replaceAll(",", "").replaceAll(".", "")); // getValueTextInputChange(numberAsText);
//                             const itemTitle = itemCopy.type == '' ? dropDownItems[itemCopy.index + 1][0].value : itemCopy.type.label;
//                             if ((itemTitle == 'Kreditkarte' || itemTitle == 'Überziehung' || itemTitle == 'Privatdarlehen') && itemCopy.value > 0) {
//                               console.log('Item has been updated to be either Kreditkarte, Überziehung, or Privatdarlehen so we are negating the amount');
//                               itemCopy.value = -itemCopy.value;
//                               console.log('Amount is now ' + itemCopy.value);
//                             }
//                             // 4. Put item back into our array (copy)
//                             sectionsCopy[section.index].content[item.index] = itemCopy;
//                             // 5. Set the state to our new copy
//                             setSections(sectionsCopy);
//                             // 6. Update overall value
//                             let content = sections[section.index].content;
//                             sectionsCopy[section.index].overallValue = content.map(it => it.value).reduce((x, y) => x + y);
//                             setSections(sectionsCopy);
//                           }}
//                         />
//                       </View>
//                       <TouchableOpacity style={styles.removeAssetButton} onPress={() => {
//                         // REMOVE AFFECTED ITEM
//                         // 1. Make a shallow copy of the sections
//                         let sectionsCopy = [...sections];
//                         // 2. Make a shallow copy of the content you want to mutate
//                         let contentCopy = sectionsCopy[section.index].content;
//                         console.log(item.index);
//                         console.log(sectionsCopy[section.index].content);
//                         // 3. Mutate the content
//                         // 3.1 remove item
//                         let mutatedContent = contentCopy.filter((_it, index) => index !== item.index);
//                         // 3.2 update indices
//                         var i = 0;
//                         mutatedContent.forEach(item => {
//                           item.index = i;
//                           i = i + 1;
//                         });
//                         // 4. Put content back into our array (copy)
//                         sectionsCopy[section.index].content = mutatedContent;
//                         // 5. Set the state to our new copy
//                         setSections(sectionsCopy);
//                         // 6. Update overall value
//                         let content = sections[section.index].content;
//                         sectionsCopy[section.index].overallValue = content.map(it => it.value).reduce((x, y) => x + y, 0);
//                         setSections(sectionsCopy);
//                       }}>
//                         <Text style={styles.removeAssetButtonText}>{t("Goals.Status.removeElement")}</Text>
//                       </TouchableOpacity>
//                     </View>
//                   </View>
//                 </View>
//               }
//             />
//             <TouchableOpacity style={styles.addAssetButton} onPress={() => {
//               // 1. Make a shallow copy of the sections
//               let sectionsCopy = [...sections];
//               // 2. Make a shallow copy of the content you want to mutate
//               let contentCopy = sectionsCopy[section.index].content;
//               // 3. Add the item
//               contentCopy.push(
//                 {
//                   'index': contentCopy.length,
//                   type: '',
//                   name: '',
//                   value: 0,
//                   open: false
//                 }
//               )
//               // 4. Put item back into our array (copy)
//               sectionsCopy[section.index].content = contentCopy;
//               // 5. Set the state to our new copy
//               setSections(sectionsCopy);
//             }}>
//               <Text style={styles.addAssetButtonText}>{t("Goals.Status.addAnotherElement")}</Text>
//             </TouchableOpacity>
//           </View>
//         )}
//       </View>
//     );
//   };

//   return (
//     <View style={styles.container}>
//       {isLoading ? <ActivityIndicator size='large' style={styles.activityIndicator}/> : (
//         <View contentContainerStyle={{flexGrow: 1}} keyboardShouldPersistTaps='handled' style={styles.mainContainer}>
//           <Accordion
//             containerStyle={styles.accordion}
//             sections={sections}
//             activeSections={activeSections}
//             renderHeader={renderHeader}
//             renderContent={renderContent}
//             onChange={updateSections}
//           ></Accordion>
//           <TouchableOpacity style={styles.continueButton} onPress={() => {
//             navigation.navigate(t("Goals.Screens.StatusContinued"), {
//               nextScreen: nextScreen,
//               netIncome: netIncome,
//               srriData: sections
//             });
//           }}>
//             <Text style={styles.continueButtonText}>{t("continue")}</Text>
//           </TouchableOpacity>
//         </View>
//       )}
//     </View>
//   );
// }