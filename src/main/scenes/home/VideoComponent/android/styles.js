import {
    StyleSheet,
    Dimensions
} from 'react-native';
import {
    WHITE,
    BLACK
  } from "resources/styles/colours";
const { width } = Dimensions.get('window');
export const styles = StyleSheet.create({
    container: {
        flex: 1
    },
    overlay: {
        ...StyleSheet.absoluteFillObject
    },
    overlaySet: {
        flex: 1,
        flexDirection: 'row',
    },
    icon: {
        color: WHITE,
        flex: 1,
        textAlign: 'center',
        textAlignVertical: 'center',
        fontSize: 25
    },
    sliderCont: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0
    },
    timer: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 5
    },
    video: {
        width,
        height: width * 0.8,
        backgroundColor: BLACK
    },
    fullscreenVideo: {
        backgroundColor: BLACK,
        position: 'absolute',
        top: 0,
        left: 0,
        bottom: 0,
        right: 0,
        elevation: 1
    },
    textColor: {
        color: WHITE
    }
});