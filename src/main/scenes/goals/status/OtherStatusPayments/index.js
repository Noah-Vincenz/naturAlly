import React, { useEffect, useState } from 'react';
import { Text, View, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Dimensions } from "react-native";
import { formatAmount } from 'src/util/HelperFunctions';
import { FlatList, TextInput } from 'react-native-gesture-handler';
import { setAsyncStorage, getAsyncStorage } from 'src/util/StorageHelper';
import { calculateGoalSuggestions, otherStatusEnum } from '../../util/GoalsCalculationUtil';
import Accordion from 'react-native-collapsible/Accordion';
import Icon from 'react-native-vector-icons/dist/FontAwesome';
import DropDownPicker from 'react-native-dropdown-picker';
import { useSelector } from 'react-redux';
import { getStyles } from "./styles";
import { useTranslation } from 'react-i18next';

const getValueTextInputChange = (numberAsText) => {
  let numberWithoutCommas = numberAsText.replaceAll(",", "").replaceAll(".", "");
  return formatAmount(Number(numberWithoutCommas)); // using Number() to remove leading zeros
};

export function OtherStatusPayments({ navigation, route }) {
  const { t } = useTranslation();
  const theme = useSelector((state) => state.ThemeReducer.theme)
  const styles = getStyles(theme)
  const { nextScreen, netIncome, srriData, otherData } = route.params;
  const [isLoading, setLoading] = useState(true);
  const [activeSections, setActiveSections] = useState([]);
  const [sections, setSections] = useState([
    {
      title: t("Goals.Status.otherStatusEnum.monthlyRateProperty"),
      type: otherStatusEnum.MONTHLY_RATE_PROPERTY,
      'index': 0,
      explanation: t("Goals.Status.monthlyRatePropertyExplanation"),
      overallValue: 0, // TODO: taken from DB (or if possible calculate from open banking API AI)
      content: []
    },
    {
      title: t("Goals.Status.otherStatusEnum.propertySavings"),
      type: otherStatusEnum.PROPERTY_SAVINGS,
      'index': 1,
      explanation: t("Goals.Status.propertySavingsExplanation"),
      overallValue: 0, // TODO: taken from DB (or if possible calculate from open banking API AI)
      content: []
    },
    {
      title: t("Goals.Status.otherStatusEnum.pensionSavings"),
      type: otherStatusEnum.PENSION_SAVINGS,
      'index': 2,
      explanation: t("Goals.Status.pensionSavingsExplanation"),
      overallValue: 0, // TODO: taken from DB (or if possible calculate from open banking API AI)
      content: []
    },
    {
      title: t("Goals.Status.otherStatusEnum.educationSavings"),
      type: otherStatusEnum.EDUCATION_SAVINGS,
      'index': 3,
      explanation: t("Goals.Status.educationSavingsExplanation"),
      overallValue: 0, // TODO: taken from DB (or if possible calculate from open banking API AI)
      content: []
    },
    {
      title: t("Goals.Status.otherStatusEnum.consumptionLoan"),
      type: otherStatusEnum.CONSUMPTION_LOAN,
      'index': 4,
      explanation: t("Goals.Status.consumptionExplanation"),
      overallValue: 0, // TODO: taken from DB (or if possible calculate from open banking API AI)
      content: []
    },
    {
      title: t("Goals.Status.otherStatusEnum.consumptionSavings"),
      type: otherStatusEnum.CONSUMPTION_SAVINGS,
      'index': 5,
      explanation: t("Goals.Status.consumptionExplanation"),
      overallValue: 0, // TODO: taken from DB (or if possible calculate from open banking API AI)
      content: []
    },
    {
      title: t("Goals.Status.otherStatusEnum.plannedPurchasesInNextTwoYears"),
      type: otherStatusEnum.PLANNED_PURCHASES_NEXT_TWO_YEARS,
      'index': 6,
      explanation: t("Goals.Status.plannedPurchasesInNextTwoYearsExplanation"),
      overallValue: 0, // TODO: taken from DB (or if possible calculate from open banking API AI)
      content: []
    },
    {
      title: t("Goals.Status.otherStatusEnum.plannedPurchasesInNextFiveYears"),
      type: otherStatusEnum.PLANNED_PURCHASES_NEXT_FIVE_YEARS,
      'index': 7,
      explanation: t("Goals.Status.plannedPurchasesInNextFiveYearsExplanation"),
      overallValue: 0, // TODO: taken from DB (or if possible calculate from open banking API AI)
      content: []
    }
  ]);
  const [dropDownItems, setDropDownItems] = useState([
    [
      {label: t("Goals.Status.loan"), value: t("Goals.Status.loan"), textStyle: styles.unselectedDropDownItemText},
      {label: t("Goals.Status.other"), value: t("Goals.Status.other"), textStyle: styles.unselectedDropDownItemText}
    ],
    [
      {label: t("Goals.Status.buildingSocietyContract"), value: t("Goals.Status.buildingSocietyContract"), textStyle: styles.unselectedDropDownItemText},
      {label: t("Goals.Status.savingsContract"), value: t("Goals.Status.savingsContract"), textStyle: styles.unselectedDropDownItemText},
      {label: t("Goals.Status.other"), value: t("Goals.Status.other"), textStyle: styles.unselectedDropDownItemText}
    ],
    [
      {label: t("Goals.Status.lifePensionInsurance"), value: t("Goals.Status.lifePensionInsurance"), textStyle: styles.unselectedDropDownItemText},
      {label: t("Goals.Status.savingsContract"), value: t("Goals.Status.savingsContract"), textStyle: styles.unselectedDropDownItemText},
      {label: t("Goals.Status.other"), value: t("Goals.Status.other"), textStyle: styles.unselectedDropDownItemText}
    ],
    [
      {label: t("Goals.Status.lifePensionInsurance"), value: t("Goals.Status.lifePensionInsurance"), textStyle: styles.unselectedDropDownItemText},
      {label: t("Goals.Status.savingsContract"), value: t("Goals.Status.savingsContract"), textStyle: styles.unselectedDropDownItemText},
      {label: t("Goals.Status.other"), value: t("Goals.Status.other"), textStyle: styles.unselectedDropDownItemText}
    ],
    [
      {label: t("Goals.Status.loan"), value: t("Goals.Status.loan"), textStyle: styles.unselectedDropDownItemText},
    ],
    [
      {label: t("Goals.Status.savings"), value: t("Goals.Status.savings"), textStyle: styles.unselectedDropDownItemText},
    ],
    [
      {label: t("Goals.Status.car"), value: t("Goals.Status.car"), textStyle: styles.unselectedDropDownItemText},
      {label: t("Goals.Status.trip"), value: t("Goals.Status.trip"), textStyle: styles.unselectedDropDownItemText},
      {label: t("Goals.Status.house"), value: t("Goals.Status.house"), textStyle: styles.unselectedDropDownItemText},
      {label: t("Goals.Status.other"), value: t("Goals.Status.other"), textStyle: styles.unselectedDropDownItemText}
    ],
    [
      {label: t("Goals.Status.car"), value: t("Goals.Status.car"), textStyle: styles.unselectedDropDownItemText},
      {label: t("Goals.Status.trip"), value: t("Goals.Status.trip"), textStyle: styles.unselectedDropDownItemText},
      {label: t("Goals.Status.house"), value: t("Goals.Status.house"), textStyle: styles.unselectedDropDownItemText},
      {label: t("Goals.Status.other"), value: t("Goals.Status.other"), textStyle: styles.unselectedDropDownItemText}
    ]
  ]);

  const updateSections = (activeSectionsIn) => setActiveSections(activeSectionsIn);

  useEffect(() => {
    getAsyncStorage('currentOtherStatusPayments')
    .then((currentOtherStatusPaymentsFromStorage) => {
      if (currentOtherStatusPaymentsFromStorage != null) {
        setSections(currentOtherStatusPaymentsFromStorage);
      }
      setLoading(false);
    });
  }, []);

  // render components 
  const renderHeader = (section) => {
    return (
      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionHeaderTitleText}>{section.title}</Text>
          <Text style={styles.sectionHeaderAmountText}>{getValueTextInputChange(section.overallValue.toString())} €</Text>
        </View>
        <View style={styles.sectionHeaderIcon}>
          {activeSections.includes(section.index) ? ( // change to up arrow if item is opened
            <Icon
            name='chevron-up'
            color={theme.PRIMARY_TEXT_COLOR}
            size={20}
            style={{backgroundColor: theme.PRIMARY_BACKGROUND_COLOR}}
          />
          ) : (
          <Icon
            name='chevron-down'
            color={theme.PRIMARY_TEXT_COLOR}
            size={20}
            style={{backgroundColor: theme.PRIMARY_BACKGROUND_COLOR}}
          />
          )}
        </View>
      </View>
    );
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
                      listMode="SCROLLVIEW"
                      style={styles.dropDownStyle}
                      scrollViewProps={{ // only works for Android
                        persistentScrollbar: true
                      }}
                      items={dropDownItems[section.index]}
                      maxHeight={Dimensions.get("window").height / 8}
                      dropDownStyle={styles.dropDownDropDownStyle}
                      containerStyle={styles.dropDownContainerStyle}
                      itemStyle={styles.dropDownItem}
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
                      defaultValue={sections[section.index].content.length > 0 && sections[section.index].content[item.index].type != '' 
                        ? sections[section.index].content[item.index].type.label 
                        : dropDownItems[section.index][0].value
                      }
                      onSelectItem={newSelectedItemType => {
                        // 1. Make a shallow copy of the sections
                        let sectionsCopy = [...sections];
                        // 2. Make a shallow copy of the item you want to mutate
                        let itemCopy = {...sectionsCopy[section.index].content[item.index]};
                        // 3. Mutate the item
                        itemCopy.type = newSelectedItemType;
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
                        placeholder={'0'}
                        placeholderTextColor={theme.TERTIARY_TEXT_COLOR}
                        value={getValueTextInputChange(item.value.toString())}
                        onChangeText={numberAsText => {
                          // UPDATE SINGLE ITEM VALUE
                          // 1. Make a shallow copy of the sections
                          let sectionsCopy = [...sections];
                          // 2. Make a shallow copy of the item you want to mutate
                          let itemCopy = {...sectionsCopy[section.index].content[item.index]};
                          // 3. Mutate the item
                          itemCopy.value = Number(numberAsText.replaceAll(",", "").replaceAll(".", "")); 
                          // 4. Put item back into our array (copy)
                          sectionsCopy[section.index].content[item.index] = itemCopy;
                          // 5. Set the state to our new copy
                          setSections(sectionsCopy);
                          // UPDATE OVERALL VALUE
                          let content = sections[section.index].content;
                          sectionsCopy[section.index].overallValue = content.map(it => it.value).reduce((x, y) => x + y);
                          setSections(sectionsCopy);
                        }}
                      />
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
              </View>
            }
          />
          <TouchableOpacity style={styles.addAssetButton} onPress={() => {
            // 1. Make a shallow copy of the sections
            let sectionsCopy = [...sections];
            // 2. Make a shallow copy of the item you want to mutate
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
      {isLoading ? <ActivityIndicator size='large' style={styles.activityIndicator}/> : (
        <View contentContainerStyle={{flexGrow: 1}} keyboardShouldPersistTaps='handled' style={styles.mainContainer}>
          <Accordion
            containerStyle={styles.accordion}
            sections={sections}
            activeSections={activeSections}
            renderHeader={renderHeader}
            renderContent={renderContent}
            onChange={updateSections}
          />
          <TouchableOpacity style={styles.continueButton} onPress={() => { 
            console.log('Pressing NEXT on \'continued status payments\' screen');
            setAsyncStorage('currentIncome', netIncome)
            .then(_ => {
              setAsyncStorage('currentSrriStatus', srriData)
              .then(_ => {
                setAsyncStorage('currentOtherStatusAssets', sections)
                .then(_ => {
                  setAsyncStorage('currentOtherStatusPayments', sections)
                  .then(_ => {
                    return calculateGoalSuggestions(netIncome, srriData, otherData, sections)
                    .then(_ => {
                      navigation.navigate(nextScreen, {
      
                      });
                    });
                  });
                });
              });
            });
          }}>
            <Text style={styles.continueButtonText}>{t("done")}</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}