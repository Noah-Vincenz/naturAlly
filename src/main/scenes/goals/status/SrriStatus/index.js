import React, {useEffect, useState} from 'react';
import {
  Text,
  View,
  TouchableOpacity,
  ActivityIndicator,
  Platform,
  Image,
} from 'react-native';
import {Dimensions} from 'react-native';
import {formatAmount} from 'src/util/HelperFunctions';
import {FlatList, ScrollView, TextInput} from 'react-native-gesture-handler';
import {getAsyncStorage} from 'src/util/StorageHelper';
import Accordion from 'react-native-collapsible/Accordion';
import Icon from 'react-native-vector-icons/Ionicons';
import {useSelector} from 'react-redux';
import {getStyles} from './styles';
import {useTranslation} from 'react-i18next';
import {srriEnum} from '../../util/GoalsCalculationUtil';
import {GREY_DARK_EXTRA_1} from '../../../../resources/styles/colours';
import CalendarPicker from 'react-native-calendar-picker';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {FONT_FAMILY_NETTO_PRO} from '../../../../resources/styles/fontfamily';
import {
  FONT_SIZE_EXTRA_SMALL,
  FONT_SIZE_SMALL,
} from '../../../../resources/styles/typography';
import moment from 'moment';
import SliderComponent from './component/SliderComponent';
import {Dropdown} from 'react-native-element-dropdown';

const getValueTextInputChange = numberAsText => {
  let numberWithoutCommas = numberAsText.split(',').join('');
  return formatAmount(numberWithoutCommas);
};

let setIndex;
let latestNetIncome;
export function SrriStatus({navigation, route}) {
  const isNewDesign = true;
  const {t} = useTranslation();
  const theme = useSelector(state => state.ThemeReducer.theme);
  const goalNetIncome = useSelector(state => state.goalReducer.goalNetIncome);
  const themeColor = theme.RED_MARS;
  const [selectedStartDate, setSelectedStartDate] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [dateTextColor, setDateTextColor] = useState(false);
  const [showCalender, setShowCalender] = useState(false);
  const [iconColor, setIconColor] = useState(false);
  const styles = getStyles(theme, themeColor);
  const {nextScreen} = route.params;
  const [isLoading, setLoading] = useState(true);
  const [netIncome, setNetIncome] = useState(3600); // TODO: taken from DB (or if possible calculate from open banking API AI)
  const [activeSections, setActiveSections] = useState([
    false,
    false,
    false,
    false,
  ]);
  const [sections, setSections] = useState([
    {
      index: 0,
    },
    {
      type: srriEnum.ASSETS_SRRI_1_2,
      index: 1,
      overallValue: 0, // TODO: taken from DB (or if possible calculate from open banking API AI)
      content: [],
    },
    {
      type: srriEnum.ASSETS_SRRI_3,
      index: 2,
      overallValue: 0, // TODO: taken from DB (or if possible calculate from open banking API AI)
      content: [],
    },
    {
      type: srriEnum.ASSETS_SRRI_3_7,
      index: 3,
      overallValue: 0, // TODO: taken from DB (or if possible calculate from open banking API AI)
      content: [],
    },
  ]);
  const [dropDownItems, setDropDownItems] = useState([
    [
      {
        label: t('Goals.Status.cash'),
        value: t('Goals.Status.cash'),
        textStyle: styles.unselectedDropDownItemText,
      },
      {
        label: t('Goals.Status.currentAccount'),
        value: t('Goals.Status.currentAccount'),
        textStyle: styles.unselectedDropDownItemText,
      },
      {
        label: t('Goals.Status.fixedTermDeposits'),
        value: t('Goals.Status.fixedTermDeposits'),
        textStyle: styles.unselectedDropDownItemText,
      },
      {
        label: t('Goals.Status.creditCard'),
        value: t('Goals.Status.creditCard'),
        textStyle: styles.unselectedDropDownItemText,
      },
      {
        label: t('Goals.Status.overdraft'),
        value: t('Goals.Status.overdraft'),
        textStyle: styles.unselectedDropDownItemText,
      },
      {
        label: t('Goals.Status.personalLoans'),
        value: t('Goals.Status.personalLoans'),
        textStyle: styles.unselectedDropDownItemText,
      },
      {
        label: t('Goals.Status.moneyMarketFunds'),
        value: t('Goals.Status.moneyMarketFunds'),
        textStyle: styles.unselectedDropDownItemText,
      },
      {
        label: t('Goals.Status.shortTermBondFunds'),
        value: t('Goals.Status.shortTermBondFunds'),
        textStyle: styles.unselectedDropDownItemText,
      },
      {
        label: t('Goals.Status.otherMaxSrri2'),
        value: t('Goals.Status.otherMaxSrri2'),
        textStyle: styles.unselectedDropDownItemText,
      },
    ],
    [
      {
        label: t('Goals.Status.bondsFunds'),
        value: t('Goals.Status.bondsFunds'),
        textStyle: styles.unselectedDropDownItemText,
      },
      {
        label: t('Goals.Status.pensionSavings'),
        value: t('Goals.Status.pensionSavings'),
        textStyle: styles.unselectedDropDownItemText,
      },
      {
        label: t('Goals.Status.propertySavings'),
        value: t('Goals.Status.propertySavings'),
        textStyle: styles.unselectedDropDownItemText,
      },
      {
        label: t('Goals.Status.educationSavings'),
        value: t('Goals.Status.educationSavings'),
        textStyle: styles.unselectedDropDownItemText,
      },
      {
        label: t('Goals.Status.otherMaxSrri3'),
        value: t('Goals.Status.otherMaxSrri3'),
        textStyle: styles.unselectedDropDownItemText,
      },
    ],
    [
      {
        label: t('Goals.Status.mixedFunds'),
        value: t('Goals.Status.mixedFunds'),
        textStyle: styles.unselectedDropDownItemText,
      },
      {
        label: t('Goals.Status.equityFunds'),
        value: t('Goals.Status.equityFunds'),
        textStyle: styles.unselectedDropDownItemText,
      },
      {
        label: t('Goals.Status.otherFunds'),
        value: t('Goals.Status.otherFunds'),
        textStyle: styles.unselectedDropDownItemText,
      },
      {
        label: t('Goals.Status.otherMinSrri4'),
        value: t('Goals.Status.otherMinSrri4'),
        textStyle: styles.unselectedDropDownItemText,
      },
    ],
  ]);

  const [isFocus, setIsFocus] = useState(false);

  const updateSections = activeSectionsIn => {
    // close open drown down pickers before closing active section
    activeSectionsIn.forEach(activeSection => {
      if (activeSection !== 0) {
        // no drop down pickers in section 0
        sections[activeSection].content.forEach(contentElem => {
          contentElem.open = false;
        });
      }
    });
    // update active accordion sections
    setActiveSections(activeSectionsIn);
  };

  useEffect(() => {
    getAsyncStorage('currentSrriStatus').then(currentSrriStatusFromStorage => {
      if (currentSrriStatusFromStorage != null) {
        console.debug('setting sections to be', currentSrriStatusFromStorage); // TODO: i believe the issue is here where we store the data in English
        // // only override content and overallValue, not index, explanation, title, subtitle
        // for (
        //   let index = 1;
        //   index < currentSrriStatusFromStorage.length;
        //   index++
        // ) { // skip first item as it is just monthly net income title, subtitle and index
        //   currentSrriStatusFromStorage[index].content = sections[index].content;
        //   currentSrriStatusFromStorage[index].overallValue = sections[index].overallValue;
        // }
        console.debug('now setting sections to be', currentSrriStatusFromStorage);
        setSections(currentSrriStatusFromStorage);
        getAsyncStorage('currentIncome').then(currentIncomeFromStorage => {
          if (currentIncomeFromStorage != null) {
            setNetIncome(currentIncomeFromStorage);
            latestNetIncome = currentIncomeFromStorage;
          }
        });
      }
      setLoading(false);
    });
  }, []);

  // render components
  const renderHeader = section => {
    if (section.index === 0) {
      return <></>;
    }
    return (
      <View style={styles.sectionHeader}>
        <View>
          <View style={{flexDirection: 'row'}}>
            <Text style={styles.sectionHeaderTitleText}>
              {t(`Goals.Status.srriEnum.title.${section.index}`)}
            </Text>
            <Text style={[styles.sectionHeaderTitleText, styles.greyTextColor]}>
              {' ' + t(`Goals.Status.srriEnum.subtitle.${section.index}`)}
            </Text>
          </View>
          <Text style={styles.sectionHeaderAmountText}>
            {section.index === 0
              ? formatAmount(latestNetIncome)
              : getValueTextInputChange(section.overallValue.toString())}{' '}
            €
          </Text>
        </View>
        <View style={styles.sectionHeaderIcon}>
          {activeSections.includes(section.index) ? ( // change to up arrow if item is opened
            <Icon
              name="chevron-down"
              color={theme.PRIMARY_TEXT_COLOR}
              size={22}
              // style={{ backgroundColor: theme.PRIMARY_BACKGROUND_COLOR }}
            />
          ) : (
            <Icon
              name="chevron-forward"
              color={theme.PRIMARY_TEXT_COLOR}
              size={22}
              // style={{ backgroundColor: theme.PRIMARY_BACKGROUND_COLOR }}
            />
          )}
        </View>
      </View>
    );
  };

  const handlePressCalender = index => {
    setIndex = index;
    setShowCalender(true);
    setDateTextColor(true);
    setIconColor(true);
  };

  const onDateChange = (date, sectionIndex, itemIndex) => {
    const formattedDate = moment(date).format('DD/MM/YYYY');
    let sectionsCopy = [...sections];
    // 2. Make a shallow copy of the item you want to mutate
    let itemCopy = {
      ...sectionsCopy[sectionIndex].content[setIndex],
    };
    // 3. Mutate the item
    itemCopy.date = formattedDate;
    // 4. Put item back into our array (copy)
    sectionsCopy[sectionIndex].content[setIndex] = itemCopy;
    // 5. Set the state to our new copy
    setSections(sectionsCopy);
    setSelectedDate(formattedDate);
    setSelectedStartDate(date);
    setShowCalender(false);
  };

  const onChangeDate = (section, item) => {
    // 1. Make a shallow copy of the sections
    let sectionsCopy = [...sections];
    // 2. Make a shallow copy of the item you want to mutate
    let itemCopy = {
      ...sectionsCopy[section.index].content[item.index],
    };
    // 3. Mutate the item
    itemCopy.date = selectedStartDate;
    // 4. Put item back into our array (copy)
    sectionsCopy[section.index].content[item.index] = itemCopy;
    // 5. Set the state to our new copy
    setSections(sectionsCopy);
  };

  const dateActiveIcon =
    themeColor === theme.RED_MARS
      ? require('resources/img/date-active-pink.png')
      : require('resources/img/date-active.png');

  const leftArrowActiveIcon =
    themeColor === theme.RED_MARS
      ? require('resources/img/left-arrow-pink.png')
      : require('resources/img/left-arrow.png');

  const rightArrowActiveIcon =
    themeColor === theme.RED_MARS
      ? require('resources/img/right-arrow-pink.png')
      : require('resources/img/right-arrrow.png');

  const renderContent = section => {
    return (
      <View>
        {section.index === 0 ? null : (
          <View style={styles.statusView}>
            <View style={styles.explanationTextView}>
              <Text style={styles.explanationText}>
                {t(`Goals.Status.srriEnum.explanation.${section.index}`)}
              </Text>
            </View>

            <FlatList
              style={styles.sectionContent}
              data={section.content}
              nestedScrollEnabled={true}
              scrollEnabled={true}
              listKey={(item, index) => `list-item-${index}`}
              renderItem={({item, index}) => (
                <View key={index.toString()}>
                  <View style={styles.assetView}>
                    <View style={styles.dropDownPickerView}>
                      <Dropdown
                        style={[
                          styles.dropdown,
                          isFocus && {
                            borderColor: theme.PRIMARY_BORDER_COLOR,
                            color: 'black',
                          },
                        ]}
                        placeholderStyle={styles.placeholderStyle}
                        selectedTextStyle={styles.selectedTextStyle}
                        inputSearchStyle={styles.inputSearchStyle}
                        iconStyle={styles.iconStyle}
                        itemTextStyle={[
                          styles.itemTextStyle,
                          {
                            color: isFocus
                              ? theme.SECONDARY_TEXT_COLOR
                              : 'black',
                          },
                        ]}
                        // data={data}
                        // search
                        // containerStyle={{backgroundColor:theme.TERTIARY_BACKGROUND_COLOR,}}
                        containerStyle={styles.dropDownContainerStyle}
                        open={sections[section.index].content[item.index].open}
                        value={
                          (sections[section.index].content[item.index].label &&
                          sections[section.index].content[item.index].label !== '')
                            ? sections[section.index].content[item.index].label
                            : dropDownItems[section.index - 1][0].label
                        }
                        data={dropDownItems[section.index - 1]}
                        maxHeight={300}
                        labelField="label"
                        valueField="value"
                        placeholder={
                          (sections[section.index].content[item.index].label &&
                          sections[section.index].content[item.index].label !== '')
                            ? sections[section.index].content[item.index].label
                            : t('Goals.Status.selectItem')
                        }
                        // placeholder={!isFocus ? t('Goals.Status.selectItem') : '...'}
                        onFocus={() => setIsFocus(true)}
                        onBlur={() => setIsFocus(false)}
                        onChange={dropDownItem => {
                          console.debug(
                            'onChange triggered for DropDown item',
                            dropDownItem,
                          );
                          // setValue(dropDownItem.value);
                          setIsFocus(false);
                          // 1. Make a shallow copy of the sections
                          let sectionsCopy = [...sections];
                          // 2. Make a shallow copy of the item you want to mutate
                          let itemCopy = {
                            ...sectionsCopy[section.index].content[item.index],
                          };
                          // 3. Mutate the item
                          itemCopy.label = dropDownItem.label;
                          // 4. Put item back into our array (copy)
                          sectionsCopy[section.index].content[item.index] =
                            itemCopy;
                          // 5. Set the state to our new copy
                          setSections(sectionsCopy);
                        }}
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
                            placeholder={t(
                              'Goals.Status.placeHolderDescription',
                            )}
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
                            value={getValueTextInputChange(
                              sections[section.index].content[
                                item.index
                              ].value.toString(),
                            )}
                            // getValueTextInputChange(
                            //   item.value.toString(),
                            // )}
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
                                // numberAsText
                                //   .replaceAll(',', '')
                                //   .replaceAll('.', ''),
                                numberAsText.split(',').join(''),
                              ); // getValueTextInputChange(numberAsText);
                              // if item has only just been created and type has not been changed via dropdown, we will use the default drop down title (first one in list)
                              const itemTitle =
                                itemCopy.label === '' &&
                                itemCopy.name === '' &&
                                itemCopy.type === ''
                                  ? dropDownItems[section.index - 1][0].value
                                  : itemCopy.label;
                              if (
                                (itemTitle === t('Goals.Status.creditCard') ||
                                  itemTitle === t('Goals.Status.overdraft') ||
                                  itemTitle === t('Goals.Status.personalLoans')) &&
                                itemCopy.value > 0
                              ) {
                                itemCopy.value = -itemCopy.value;
                              }
                              // itemCopy.label = itemTitle;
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
                      {section.index === 2 ? (
                        <View style={styles.assetContentView}>
                          <View style={styles.rowColum}>
                            <Text style={styles.inputParagraphText}>
                              {t('Goals.Status.monthlyPayment')}
                            </Text>
                            <TextInput
                              style={styles.assetTitleTextInputView}
                              keyboardType="numeric"
                              maxLength={8}
                              placeholder={'0€'}
                              placeholderTextColor={theme.TERTIARY_TEXT_COLOR}
                              value={
                                //getValueTextInputChange(
                                // sections[section.index].content[
                                //   item.index
                                // ].payment//.toString(),
                                getValueTextInputChange(item.payment.toString())
                              }
                              onChangeText={newPaymentAmount => {
                                let newPaymentAmountWithoutCommas =
                                  newPaymentAmount.split(',').join('');
                                console.debug(
                                  'new payment amount',
                                  newPaymentAmountWithoutCommas,
                                );
                                // 1. Make a shallow copy of the sections
                                let sectionsCopy = [...sections];
                                // 2. Make a shallow copy of the item you want to mutate
                                let itemCopy = {
                                  ...sectionsCopy[section.index].content[
                                    item.index
                                  ],
                                };
                                // 3. Mutate the item
                                itemCopy.payment = Number(
                                  newPaymentAmountWithoutCommas,
                                );
                                itemCopy.payment =
                                  newPaymentAmountWithoutCommas;
                                // 4. Put item back into our array (copy)
                                sectionsCopy[section.index].content[
                                  item.index
                                ] = itemCopy;
                                // 5. Set the state to our new copy
                                setSections(sectionsCopy);
                              }}
                            />
                          </View>

                          <View style={styles.rowColum}>
                            <Text style={styles.inputParagraphText}>
                              {t('Goals.Status.fixedUntil')}
                            </Text>
                            <TouchableOpacity
                              onPress={() => handlePressCalender(index)}
                              style={[
                                styles.calenderInputContainer1,
                                dateTextColor
                                  ? {borderColor: themeColor}
                                  : {borderColor: theme.PRIMARY_BORDER_COLOR},
                              ]}>
                              <View style={{justifyContent: 'center'}}>
                                <Text
                                  style={{
                                    color: dateTextColor
                                      ? themeColor
                                      : theme.PRIMARY_BORDER_COLOR,
                                    fontFamily: FONT_FAMILY_NETTO_PRO,
                                    fontSize: FONT_SIZE_EXTRA_SMALL,
                                  }}>
                                  {selectedDate
                                    ? sections[section.index].content[
                                        item.index
                                      ].date
                                    : t('Goals.Status.fixedUntil')}
                                </Text>
                              </View>
                              <View
                                style={{
                                  justifyContent: 'center',
                                  paddingBottom:
                                    Platform.OS === 'ios' ? hp('0.5%') : 0,
                                }}>
                                <Image
                                  source={
                                    iconColor
                                      ? dateActiveIcon
                                      : require('resources/img/date-inactive.png')
                                  }
                                  style={{
                                    width: wp('6%'),
                                    height: wp('6%'),
                                  }}
                                />
                              </View>
                            </TouchableOpacity>
                          </View>
                        </View>
                      ) : null}
                      <TouchableOpacity
                        style={styles.removeAssetButton}
                        onPress={() => {
                          // REMOVE AFFECTED ITEM
                          // 1. Make a shallow copy of the sections
                          let sectionsCopy = [...sections];
                          // 2. Make a shallow copy of the content you want to mutate
                          let contentCopy = sectionsCopy[section.index].content;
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
                    {showCalender ? (
                      <View style={styles.calenderContainer}>
                        <CalendarPicker
                          onDateChange={date =>
                            onDateChange(date, section.index, index)
                          }
                          selectedDayColor={themeColor}
                          selectedDayTextColor={
                            themeColor === theme.RED_MARS
                              ? theme.TEXT_COLOR_FOR_YELLOW_BUTTON
                              : theme.WHITE_DARK
                          }
                          todayBackgroundColor={'transparent'}
                          selectedStartDate={selectedStartDate}
                          textStyle={{
                            color: theme.PRIMARY_TEXT_COLOR,
                            fontFamily: FONT_FAMILY_NETTO_PRO,
                          }}
                          width={wp('90%')}
                          weekdays={[
                            'SUN',
                            'MON',
                            'TUE',
                            'WED',
                            'THU',
                            'FRI',
                            'SAT',
                          ]}
                          previousComponent={
                            <Image
                              source={leftArrowActiveIcon}
                              style={{
                                width: 28,
                                height: 28,
                                marginLeft: wp('10%'),
                              }}
                            />
                          }
                          dayLabelsWrapper={{
                            borderTopWidth: 0,
                            borderBottomWidth: 0,
                          }}
                          monthTitleStyle={{
                            fontFamily: FONT_FAMILY_NETTO_PRO,
                            fontSize: FONT_SIZE_SMALL,
                          }}
                          yearTitleStyle={{
                            fontFamily: FONT_FAMILY_NETTO_PRO,
                            fontSize: FONT_SIZE_SMALL,
                          }}
                          nextComponent={
                            <Image
                              source={rightArrowActiveIcon}
                              style={{
                                width: 28,
                                height: 28,
                                marginRight: wp('10%'),
                              }}
                            />
                          }
                        />
                      </View>
                    ) : null}
                  </View>
                </View>
              )}
            />
            <TouchableOpacity
              style={styles.addAssetButton}
              onPress={() => {
                // 1. Make a shallow copy of the sections
                let sectionsCopy = [...sections];
                // 2. Make a shallow copy of the content you want to mutate
                let contentCopy = sectionsCopy[section.index].content;
                // 3. Add the item
                contentCopy.push({
                  index: contentCopy.length,
                  type: '',
                  label: '',
                  name: '',
                  value: 0,
                  open: false,
                  payment: 0,
                  date: '',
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
        )}
      </View>
    );
  };

  const listHeaderComponent = () => {
    return (
      <View testID="@SliderComponent">
        <SliderComponent
          onSlidingComplete={data => (latestNetIncome = data[0])}
          minimumValue={0}
          maximumValue={15000}
          step={500}
          goalNetIncome={goalNetIncome}
        />
      </View>
    );
  };

  const renderItem = ({item, index}) => {
    return (
      <View key={index.toString()}>
        <Text style={[styles.textLabel, styles.marginContainer]}>
          {t('Goals.Status.myAssets')}
        </Text>
        <View style={{width: '100%'}} testID="@Accordion">
          <Accordion
            containerStyle={styles.accordion}
            sections={sections}
            activeSections={activeSections}
            renderHeader={renderHeader}
            renderContent={renderContent}
            onChange={updateSections}
          />
        </View>
      </View>
    );
  };

  const listFooterComponent = () => {
    return (
      <TouchableOpacity
        testID="@Button"
        style={styles.continueButton}
        onPress={() => {
          console.debug('navigating to StatusContinuedAssets --- 1');
          console.debug(sections);
          console.debug(
            sections.filter(it => it.type === srriEnum.ASSETS_SRRI_3)[0],
          );
          console.debug(
            sections
              .filter(it => it.type === srriEnum.ASSETS_SRRI_3)[0]
              .content.filter(
                it => it.label === t('Goals.Status.pensionSavings'),
              ),
          );
          navigation.navigate(t('Goals.Screens.StatusContinuedAssets'), {
            nextScreen: nextScreen,
            netIncome: goalNetIncome,
            srriData: sections,
          });
        }}>
        <Text style={styles.continueButtonText}>
          {t('continue').toUpperCase()}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View contentContainerStyle={styles.container} testID="@GoalStatusScreen">
      {!isNewDesign ? (
        <View
          contentContainerStyle={{flexGrow: 1}}
          keyboardShouldPersistTaps="handled"
          style={styles.mainContainer}>
          <Accordion
            containerStyle={styles.accordion}
            sections={sections}
            activeSections={activeSections}
            renderHeader={renderHeader}
            renderContent={renderContent}
            onChange={updateSections}
          />
          <TouchableOpacity
            style={styles.continueButton}
            onPress={() => {
              console.debug('navigating to StatusContinuedAssets --- 2');
              console.debug(sections);
              navigation.navigate(t('Goals.Screens.StatusContinuedAssets'), {
                nextScreen: nextScreen,
                netIncome: goalNetIncome,
                srriData: sections,
              });
            }}>
            <Text style={styles.continueButtonText}>{t('continue')}</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={{marginVertical: 10}} testID={'@GoalStatusFlatList'}>
          <FlatList
            style={styles.sectionContent}
            data={[0]}
            nestedScrollEnabled={true}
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
