// import React, { Component } from 'react';
// import {
//   View,
//   Image,
//   Text,
//   TouchableOpacity,
//   Animated,
//   DeviceEventEmitter,
// } from 'react-native';
// import {
//   widthPercentageToDP as wp,
//   heightPercentageToDP as hp,
// } from 'react-native-responsive-screen';
// import PropTypes from 'prop-types';
// import { StyleToolbar } from './component_styles/StyleToolbar';

// class MyAppBar extends Component {
//   constructor(props) {
//     super(props);
//     if (Text.defaultProps == null) Text.defaultProps = {};
//     Text.defaultProps.allowFontScaling = false;

//     this.state = {
//       notifcationCount: 0,
//       isFocused: false,
//     };
//   }

//   componentDidMount() {
//     this.eventListener = DeviceEventEmitter.addListener(
//       'NotificationCount',
//       this.handleNotificationCountEvent,
//     );
//   }

//   handleNotificationCountEvent = event => {
//     this.setState({ notifcationCount: event.count });
//   };

//   componentWillUnmount() {
//     this._animatedIsFocused = new Animated.Value(
//       this.props.value === '' ? 0 : 1,
//     );
//     this.eventListener.remove();
//   }

//   render() {
//     const {
//       leftImage,
//       titleName,
//       rightFirstImage,
//       rightSecondImage,
//       onLeftImagePress,
//       onRightFirstImagePress,
//       onRightSecondImagePress,
//       containerStyle,
//       titleNameStyle,
//       imageLeftStyle,
//       imageRightStyle,
//       imageStyleRightSub,
//     } = this.props;

//     return (
//       <View style={StyleToolbar.containerView}>
//         <View style={[StyleToolbar.innerContainerStyle, containerStyle]}>
//           {leftImage != null && (
//             <TouchableOpacity
//               onPress={onLeftImagePress}
//               style={StyleToolbar.imageLeftContainer}>
//               <Image
//                 style={
//                   imageLeftStyle
//                     ? [StyleToolbar.imageLeftStyle, imageLeftStyle]
//                     : StyleToolbar.imageLeftStyle
//                 }
//                 source={leftImage}
//               />
//             </TouchableOpacity>
//           )}
//           {titleName != null && (
//             <View
//               style={
//                 leftImage != null
//                   ? StyleToolbar.titleViewStyle
//                   : [StyleToolbar.titleViewStyle, { paddingLeft: wp('4%') }]
//               }>
//               <Text
//                 style={[StyleToolbar.titleTextStyle, titleNameStyle]}
//                 allowFontScaling={false}
//                 numberOfLines={1}>
//                 {titleName}
//               </Text>
//             </View>
//           )}

//           <View style={StyleToolbar.rightContainer}>
//             <TouchableOpacity
//               onPress={onRightFirstImagePress}
//               activeOpacity={0.5}
//               style={StyleToolbar.imageRightContainer}>
//               <Image
//                 style={
//                   imageRightStyle
//                     ? [StyleToolbar.imageStyleRightSub, imageRightStyle]
//                     : StyleToolbar.imageStyleRightSub
//                 }
//                 source={rightFirstImage}
//               />
//             </TouchableOpacity>
//             {rightSecondImage != null && (
//               <TouchableOpacity
//                 onPress={onRightSecondImagePress}
//                 activeOpacity={0.5}
//                 style={StyleToolbar.imageRightContainer}>
//                 <Image
//                   style={
//                     imageStyleRightSub
//                       ? [StyleToolbar.imageStyleRightSub, imageStyleRightSub]
//                       : StyleToolbar.imageStyleRightSub
//                   }
//                   source={rightSecondImage}
//                 />
//               </TouchableOpacity>
//             )}
//           </View>
//         </View>
//       </View>
//     );
//   }
// }
// export { MyAppBar };

// MyAppBar.defaultProps = {
//   containerStyle: {},
// };

// MyAppBar.propTypes = {
//   containerStyle: PropTypes.object,
// };



import React, { Component } from 'react';
import {
  View,
  Image,
  Text,
  TouchableOpacity,
  Animated,
  DeviceEventEmitter,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import PropTypes from 'prop-types';
import { StyleToolbar } from './component_styles/StyleToolbar';

class MyAppBar extends Component {
  constructor(props) {
    super(props);
    if (Text.defaultProps == null) Text.defaultProps = {};
    Text.defaultProps.allowFontScaling = false;

    this.state = {
      notifcationCount: 0,
      isFocused: false,
    };
  }

  componentDidMount() {
    this.eventListener = DeviceEventEmitter.addListener(
      'NotificationCount',
      this.handleNotificationCountEvent,
    );
  }

  handleNotificationCountEvent = event => {
    this.setState({ notifcationCount: event.count });
  };

  componentWillUnmount() {
    this._animatedIsFocused = new Animated.Value(
      this.props.value === '' ? 0 : 1,
    );
    this.eventListener.remove();
  }

  render() {
    const {
      leftImage,
      titleName,
      rightFirstImage,
      rightSecondImage,
      onLeftImagePress,
      onRightFirstImagePress,
      onRightSecondImagePress,
      containerStyle,
      titleNameStyle,
      imageLeftStyle,
      imageRightStyle,
      imageStyleRightSub,
    } = this.props;

    return (
      <View style={StyleToolbar.containerView}>
        <View style={[StyleToolbar.innerContainerStyle, containerStyle]}>
          {leftImage != null && (
            <TouchableOpacity
              onPress={onLeftImagePress}
              style={StyleToolbar.imageLeftContainer}>
              <Image
                style={
                  imageLeftStyle
                    ? [StyleToolbar.imageLeftStyle, imageLeftStyle]
                    : StyleToolbar.imageLeftStyle
                }
                source={leftImage}
              />
            </TouchableOpacity>
          )}
          {titleName != null && (
            <View
              style={
                leftImage != null
                  ? StyleToolbar.titleViewStyle
                  : [StyleToolbar.titleViewStyle, { paddingLeft: wp('4%') }]
              }>
              <Text
                style={[StyleToolbar.titleTextStyle, titleNameStyle]}
                allowFontScaling={false}
                numberOfLines={1}>
                {titleName}
              </Text>
            </View>
          )}

          <View style={StyleToolbar.rightContainer}>
            <TouchableOpacity
              onPress={onRightFirstImagePress}
              activeOpacity={0.5}
              style={StyleToolbar.imageRightContainer}>
              <Image
                style={
                  imageRightStyle
                    ? [StyleToolbar.imageStyleRightSub, imageRightStyle]
                    : StyleToolbar.imageStyleRightSub
                }
                source={rightFirstImage}
              />
            </TouchableOpacity>
            {rightSecondImage != null && (
              <TouchableOpacity
                onPress={onRightSecondImagePress}
                activeOpacity={0.5}
                style={StyleToolbar.imageRightContainer}>
                <Image
                  style={
                    imageStyleRightSub
                      ? [StyleToolbar.imageStyleRightSub, imageStyleRightSub]
                      : StyleToolbar.imageStyleRightSub
                  }
                  source={rightSecondImage}
                />
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    );
  }
}
export { MyAppBar };

MyAppBar.defaultProps = {
  containerStyle: {},
};

MyAppBar.propTypes = {
  containerStyle: PropTypes.object,
};
