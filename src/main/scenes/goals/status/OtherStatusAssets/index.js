import React, {useEffect, useState} from 'react';
import {
  Text,
  View,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import {Dimensions} from 'react-native';
import {formatAmount} from 'src/util/HelperFunctions';
import {FlatList, TextInput} from 'react-native-gesture-handler';
import {setAsyncStorage, getAsyncStorage} from 'src/util/StorageHelper';
import {
  calculateGoalSuggestions,
  srriEnum,
  otherStatusEnum,
} from '../../util/GoalsCalculationUtil';
import Accordion from 'react-native-collapsible/Accordion';
import Icon from 'react-native-vector-icons/Ionicons';
import DropDownPicker from 'react-native-dropdown-picker';
import {useSelector} from 'react-redux';
import {getStyles} from './styles';
import {useTranslation} from 'react-i18next';

const getValueTextInputChange = numberAsText => {
  let numberWithoutCommas = numberAsText
    .replaceAll(',', '')
    .replaceAll('.', '');
  return formatAmount(Number(numberWithoutCommas)); // using Number() to remove leading zeros
};

export function OtherStatusAssets({navigation, route}) {
  const {t} = useTranslation();
  const theme = useSelector(state => state.ThemeReducer.theme);
  const styles = getStyles(theme);
  const {nextScreen, netIncome, srriData} = route.params;
  const [isLoading, setLoading] = useState(true);
  const [activeSections, setActiveSections] = useState([]);
  const [sections, setSections] = useState([
    {
      title: t('Goals.Status.otherStatusEnum.realEstateAssets'),
      type: otherStatusEnum.REAL_ESTATE_ASSETS,
      index: 0,
      explanation: t('Goals.Status.propertyCapitalExplanation'),
      overallValue: 0, // TODO: taken from DB (or if possible calculate from open banking API AI)
      content: [],
    },
    {
      title: t('Goals.Status.otherStatusEnum.otherAssets'),
      type: otherStatusEnum.OTHER_ASSETS,
      index: 1,
      explanation: t('Goals.Status.otherCapitalExplanation'),
      overallValue: 0, // TODO: taken from DB (or if possible calculate from open banking API AI)
      content: [],
    },
    {
      title: t('Goals.Status.otherStatusEnum.realEstateFinancing'),
      type: otherStatusEnum.REAL_ESTATE_FINANCING,
      index: 2,
      explanation: t('Goals.Status.propertyFinancingExplanation'),
      overallValue: 0, // TODO: taken from DB (or if possible calculate from open banking API AI)
      content: [],
    },
    {
      title: t('Goals.Status.otherStatusEnum.otherLiabilities'),
      type: otherStatusEnum.OTHER_LIABILITIES,
      index: 3,
      explanation: t('Goals.Status.otherLiabilitiesExplanation'),
      overallValue: 0, // TODO: taken from DB (or if possible calculate from open banking API AI)
      content: [],
    },
  ]);
  const [dropDownItems, setDropDownItems] = useState([
    [
      {
        label: t('Goals.Status.singleFamilyHome'),
        value: t('Goals.Status.singleFamilyHome'),
        textStyle: styles.unselectedDropDownItemText,
      },
      {
        label: t('Goals.Status.multipleFamilyHome'),
        value: t('Goals.Status.multipleFamilyHome'),
        textStyle: styles.unselectedDropDownItemText,
      },
      {
        label: t('Goals.Status.condominium'),
        value: t('Goals.Status.condominium'),
        textStyle: styles.unselectedDropDownItemText,
      },
      {
        label: t('Goals.Status.holidayHome'),
        value: t('Goals.Status.holidayHome'),
        textStyle: styles.unselectedDropDownItemText,
      },
      {
        label: t('Goals.Status.realEstate'),
        value: t('Goals.Status.realEstate'),
        textStyle: styles.unselectedDropDownItemText,
      },
      {
        label: t('Goals.Status.other'),
        value: t('Goals.Status.other'),
        textStyle: styles.unselectedDropDownItemText,
      },
    ],
    [
      {
        label: t('Goals.Status.artCarpetsGold'),
        value: t('Goals.Status.artCarpetsGold'),
        textStyle: styles.unselectedDropDownItemText,
      },
      {
        label: t('Goals.Status.oldTimer'),
        value: t('Goals.Status.oldTimer'),
        textStyle: styles.unselectedDropDownItemText,
      },
      {
        label: t('Goals.Status.other'),
        value: t('Goals.Status.other'),
        textStyle: styles.unselectedDropDownItemText,
      },
    ],
    [
      {
        label: t('Goals.Status.otherLiquidLiabilities'),
        value: t('Goals.Status.otherLiquidLiabilities'),
        textStyle: styles.unselectedDropDownItemText,
      },
      {
        label: t('Goals.Status.other'),
        value: t('Goals.Status.other'),
        textStyle: styles.unselectedDropDownItemText,
      },
    ],
    [
      {
        label: t('Goals.Status.otherLiquidLiabilities'),
        value: t('Goals.Status.otherLiquidLiabilities'),
        textStyle: styles.unselectedDropDownItemText,
      },
    ],
  ]);

  const updateSections = activeSectionsIn =>
    setActiveSections(activeSectionsIn);

  useEffect(() => {
    getAsyncStorage('currentOtherStatusAssets').then(
      currentOtherStatusAssetsFromStorage => {
        if (currentOtherStatusAssetsFromStorage != null) {
          setSections(currentOtherStatusAssetsFromStorage);
        }
        setLoading(false);
      },
    );
  }, []);

  // render components
  const renderHeader = section => {
    return (
      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionHeaderTitleText}>{section.title}</Text>
          <Text style={styles.sectionHeaderAmountText}>
            {getValueTextInputChange(section.overallValue.toString())} €
          </Text>
        </View>
        <View style={styles.sectionHeaderIcon}>
          {activeSections.includes(section.index) ? ( // change to up arrow if item is opened
            <Icon
              name="chevron-down"
              color={theme.PRIMARY_TEXT_COLOR}
              size={22}
            />
          ) : (
            <Icon
              name="chevron-forward"
              color={theme.PRIMARY_TEXT_COLOR}
              size={22}
            />
          )}
        </View>
      </View>
    );
  };

  const renderContent = section => {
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
            listKey={(item, index) => `list-item-${index}`}
            renderItem={({item, index}) => (
              <View>
                <View style={styles.assetView}>
                  <View style={styles.dropDownPickerView}>
                    <DropDownPicker
                      open={sections[section.index].content[item.index].open}
                      value={
                        sections[section.index].content[item.index].type.label
                          ? sections[section.index].content[item.index].type
                              .label
                          : dropDownItems[section.index][0].label
                      }
                      listMode="SCROLLVIEW"
                      style={styles.dropDownStyle}
                      scrollViewProps={{
                        // only works for Android
                        persistentScrollbar: true,
                      }}
                      items={dropDownItems[section.index]}
                      maxHeight={Dimensions.get('window').height / 8}
                      dropDownStyle={styles.dropDownDropDownStyle}
                      containerStyle={styles.dropDownContainerStyle}
                      itemStyle={styles.dropDownItem}
                      onPress={() => {
                        // CLOSE (IF OPEN) OR OPEN (IF CLOSE) DROP DOWN PICKER
                        // 1. Make a shallow copy of the sections
                        let sectionsCopy = [...sections];
                        // 2. Make a shallow copy of the item you want to mutate
                        let itemCopy = {
                          ...sectionsCopy[section.index].content[item.index],
                        };
                        // 3. Mutate the item
                        var bool =
                          sections[section.index].content[item.index].open;
                        itemCopy.open = !bool;
                        // 4. Put item back into our array (copy)
                        sectionsCopy[section.index].content[item.index] =
                          itemCopy;
                        // 5. Set the state to our new copy
                        setSections(sectionsCopy);
                      }}
                      labelStyle={styles.selectedDropDownItemText}
                      defaultValue={
                        sections[section.index].content.length > 0 &&
                        sections[section.index].content[item.index].type != ''
                          ? sections[section.index].content[item.index].type
                              .label
                          : dropDownItems[section.index][0].value
                      }
                      onSelectItem={newSelectedItemType => {
                        // 1. Make a shallow copy of the sections
                        let sectionsCopy = [...sections];
                        // 2. Make a shallow copy of the item you want to mutate
                        let itemCopy = {
                          ...sectionsCopy[section.index].content[item.index],
                        };
                        // 3. Mutate the item
                        itemCopy.type = newSelectedItemType;
                        // 4. Put item back into our array (copy)
                        sectionsCopy[section.index].content[item.index] =
                          itemCopy;
                        // 5. Set the state to our new copy
                        setSections(sectionsCopy);
                      }}
                      selectedLabelStyle={styles.selectedLabelStyle}
                      arrowColor={theme.RED_MARS}
                      theme={'DARK'}
                    />
                  </View>
                  <View style={styles.assetBodyView}>
                    <View style={styles.assetContentView}>
                      <View style={styles.rowColum}>
                        <Text style={styles.inputParagraphText}>
                          {t('Goals.Status.placeHolderDescription')}
                        </Text>
                        <TextInput
                          style={styles.assetTitleTextInputView}
                          placeholder={t('Goals.Status.placeHolderDescription')}
                          placeholderTextColor={theme.RED_MARS}
                          value={
                            sections[section.index].content[item.index].name
                          }
                          onChangeText={newName => {
                            // 1. Make a shallow copy of the sections
                            let sectionsCopy = [...sections];
                            // 2. Make a shallow copy of the item you want to mutate
                            let itemCopy = {
                              ...sectionsCopy[section.index].content[
                                item.index
                              ],
                            };
                            // 3. Mutate the item
                            itemCopy.name = newName;
                            // 4. Put item back into our array (copy)
                            sectionsCopy[section.index].content[item.index] =
                              itemCopy;
                            // 5. Set the state to our new copy
                            setSections(sectionsCopy);
                          }}
                        />
                      </View>
                      <View style={styles.rowColum}>
                        <Text style={styles.inputParagraphText}>
                          {t('Goals.Status.amount')}
                        </Text>
                        <TextInput
                          style={styles.assetTitleTextInputView}
                          keyboardType="numeric"
                          maxLength={8}
                          placeholder={'0€'}
                          placeholderTextColor={theme.TERTIARY_TEXT_COLOR}
                          value={getValueTextInputChange(item.value.toString())}
                          onChangeText={numberAsText => {
                            // UPDATE SINGLE ITEM VALUE
                            // 1. Make a shallow copy of the sections
                            let sectionsCopy = [...sections];
                            // 2. Make a shallow copy of the item you want to mutate
                            let itemCopy = {
                              ...sectionsCopy[section.index].content[
                                item.index
                              ],
                            };
                            // 3. Mutate the item
                            itemCopy.value = Number(
                              numberAsText
                                .replaceAll(',', '')
                                .replaceAll('.', ''),
                            ); // getValueTextInputChange(numberAsText);
                            const itemTitle =
                              itemCopy.type == ''
                                ? dropDownItems[itemCopy.index + 1][0].value
                                : itemCopy.type.label;
                            if (
                              (itemTitle == 'Kreditkarte' ||
                                itemTitle == 'Überziehung' ||
                                itemTitle == 'Privatdarlehen') &&
                              itemCopy.value > 0
                            ) {
                              console.log(
                                'Item has been updated to be either Kreditkarte, Überziehung, or Privatdarlehen so we are negating the amount',
                              );
                              itemCopy.value = -itemCopy.value;
                              console.log('Amount is now ' + itemCopy.value);
                            }
                            // 4. Put item back into our array (copy)
                            sectionsCopy[section.index].content[item.index] =
                              itemCopy;
                            // 5. Set the state to our new copy
                            setSections(sectionsCopy);
                            // 6. Update overall value
                            let content = sections[section.index].content;
                            sectionsCopy[section.index].overallValue = content
                              .map(it => it.value)
                              .reduce((x, y) => x + y);
                            setSections(sectionsCopy);
                          }}
                        />
                      </View>
                    </View>
                    <TouchableOpacity
                      style={styles.removeAssetButton}
                      onPress={() => {
                        // REMOVE AFFECTED ITEM
                        // 1. Make a shallow copy of the sections
                        let sectionsCopy = [...sections];
                        // 2. Make a shallow copy of the content you want to mutate
                        let contentCopy = sectionsCopy[section.index].content;
                        console.log(item.index);
                        console.log(sectionsCopy[section.index].content);
                        // 3. Mutate the content
                        // 3.1 remove item
                        let mutatedContent = contentCopy.filter(
                          (_it, index) => index !== item.index,
                        );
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
                        sectionsCopy[section.index].overallValue = content
                          .map(it => it.value)
                          .reduce((x, y) => x + y, 0);
                        setSections(sectionsCopy);
                      }}>
                      <Text style={styles.removeAssetButtonText}>
                        {t('Goals.Status.removeElement')}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            )}
          />
          <TouchableOpacity
            style={styles.addAssetButton}
            onPress={() => {
              // 1. Make a shallow copy of the sections
              let sectionsCopy = [...sections];
              // 2. Make a shallow copy of the item you want to mutate
              let contentCopy = sectionsCopy[section.index].content;
              // 3. Add the item
              contentCopy.push({
                index: contentCopy.length,
                type: '',
                name: '',
                value: 0,
                open: false,
              });
              // 4. Put item back into our array (copy)
              sectionsCopy[section.index].content = contentCopy;
              // 5. Set the state to our new copy
              setSections(sectionsCopy);
            }}>
            <Text style={styles.addAssetButtonText}>
              {`+  ${t('Goals.Status.addAnotherElement')}`}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const listHeaderComponent = () => {
    return (
      <View>
        <Text style={[styles.textLabel, styles.verticalSpacing]}>
          {t('Goals.Status.myAssetsContinued')}
        </Text>
      </View>
    );
  };

  const renderItem = ({item, index}) => {
    return (
      <View key={index.toString()}>
        <Accordion
          containerStyle={styles.accordion}
          sections={sections}
          activeSections={activeSections}
          renderHeader={renderHeader}
          renderContent={renderContent}
          onChange={updateSections}
        />
      </View>
    );
  };

  const listFooterComponent = () => {
    return (
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.continueButton, styles.bgColor]}
          onPress={() => navigation.goBack()}>
          <Text
            style={[
              styles.continueButtonText,
              {color: theme.PRIMARY_TEXT_COLOR},
            ]}>
            {t('back')}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.continueButton}
          onPress={() => {
            console.debug("Pressing NEXT on 'continued status assets' screen");
            setAsyncStorage('currentIncome', netIncome).then(_ => {
              setAsyncStorage('currentSrriStatus', srriData).then(_ => {
                setAsyncStorage('currentOtherStatusAssets', sections).then(
                  _ => {
                    console.log(`Starting goals calculation`);
                    return calculateGoalSuggestions(t).then(_ => {
                      console.log(
                        `Completed goals calculation, navigating to [${nextScreen}] screen if no existing property / pension savings have been identified`,
                      );
                      // check whether pension savings / property savings != null and if so display intermediate screen, further passing down nextScreen
                      var pensionSavingsSum = 0;
                      srriData
                        .filter(it => it.type == srriEnum.ASSETS_SRRI_3)[0]
                        .content.filter(
                          it =>
                            it.type.label == t('Goals.Status.pensionSavings'),
                        )
                        .forEach(
                          it =>
                            (pensionSavingsSum = pensionSavingsSum + it.value),
                        );
                      console.log(
                        `Calculated pension savings sum: ${pensionSavingsSum}`,
                      );
                      var propertySavingsSum = 0;
                      srriData
                        .filter(it => it.type == srriEnum.ASSETS_SRRI_3)[0]
                        .content.filter(
                          it =>
                            it.type.label == t('Goals.Status.propertySavings'),
                        )
                        .forEach(
                          it =>
                            (propertySavingsSum =
                              propertySavingsSum + it.value),
                        );
                      console.log(
                        `Calculated property savings sum: ${propertySavingsSum}`,
                      );
                      if (pensionSavingsSum != 0 || propertySavingsSum != 0) {
                        console.log(`Not navigating directly to ${nextScreen}`);
                        if (pensionSavingsSum != 0 && propertySavingsSum != 0) {
                          navigation.navigate(
                            t('Goals.Screens.ExistingPropertyContracts'),
                            {
                              showExistingPensionContractsScreen: true,
                              nextScreen: nextScreen,
                            },
                          );
                        } else if (propertySavingsSum != 0) {
                          navigation.navigate(
                            t('Goals.Screens.ExistingPropertyContracts'),
                            {
                              showExistingPensionContractsScreen: false,
                              nextScreen: nextScreen,
                            },
                          );
                        } else {
                          // only pensionSavingsSum != 0
                          navigation.navigate(
                            t('Goals.Screens.ExistingPensionContracts'),
                            {
                              nextScreen: nextScreen,
                              propertyAssetsAreBeingMoved: true, // no existing property contracts
                            },
                          );
                        }
                      } else {
                        setAsyncStorage('goalStatusComplete', true).then(_ => {
                          console.log(`Navigating directly to ${nextScreen}`);
                          navigation.navigate(nextScreen);
                        });
                      }
                    });
                  },
                );
              });
            });
          }}>
          <Text style={styles.continueButtonText}>{t('continue')}</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {isLoading ? (
        <ActivityIndicator size="large" style={styles.activityIndicator} />
      ) : (
        <View
          contentContainerStyle={{flexGrow: 1}}
          keyboardShouldPersistTaps="handled"
          style={styles.mainContainer}>
          <FlatList
            style={styles.sectionContent}
            data={[0]}
            scrollEnabled={true}
            listKey={(item, index) => `list-item-${index}`}
            ListHeaderComponent={listHeaderComponent}
            renderItem={renderItem}
            ListFooterComponent={listFooterComponent}
          />
        </View>
      )}
    </View>
  );
}
