import {
  StyleSheet,
  Text,
  Alert,
  TextInput,
  View,
  Animated,
  Modal,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Pressable,
  TouchableOpacity,
  PermissionsAndroid,
  Image,
} from 'react-native';
import React, {useRef, useState, useEffect} from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import Geolocation from 'react-native-geolocation-service';
import VideoPlayer from 'react-native-video-player';

//learn logic of hide and show icon when typing
function ChatScreen() {
  const playerRef = useRef(null);
  const [location, setLocation] = useState('');
  const [dateTime, setDateTime] = useState('');
  const [name, setName] = useState('');
  const [video, setVideo] = useState(null); // ✅ store video instead of image
  const [image, setImage] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const attachAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(attachAnim, {
      toValue: name.trim().length > 0 ? 310 : 0, // shift 40 to right if there's text
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, []);

  const handleSubmit = () => {
    if (name.trim() === '') {
      Alert.alert('Error', 'Name cannot be empty.');
      return;
    }
    console.log('data stored', name);
    setName('');
  };

  // Request Camera Permission (only for Android)
  const requestCameraPermission = async () => {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CAMERA,
        {
          title: 'Camera Permission',
          message: 'This app needs access to your camera',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        },
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    } catch (err) {
      console.warn('Permission error:', err);
      return false;
    }
  };

  // ✅ Function to record video
  const startRecording = async () => {
    const isCameraPermitted = await requestCameraPermission();

    if (
      !isCameraPermitted &&
      Platform.OS === 'android' &&
      Platform.Version <= 33
    ) {
      Alert.alert(
        'Permission Denied',
        'Camera permission is required to use this feature.',
      );
      return;
    }

    const options = {
      mediaType: 'video', // ✅ video instead of photo
      videoQuality: 'high', // 'low', 'medium', 'high'
      durationLimit: 30, // ✅ limit video duration to 30s
      saveToPhotos: true,
    };

    launchCamera(options, response => {
      if (response.didCancel) {
        console.log('User cancelled video recording');
      } else if (response.errorCode) {
        console.log('Camera error: ', response.errorMessage);
        Alert.alert(
          'Error',
          response.errorMessage ||
            'An error occurred while accessing the camera.',
        );
      } else {
        console.log('Captured video:', response.assets);
        setVideo(response.assets?.[0]); // ✅ store recorded video
        setModalVisible(false);
        Alert.alert('Success', 'Video saved to gallery 🎥');
      }
    });
  };

  // const camera = async () => {
  //   const isCameraPermitted = await requestCameraPermission();

  //   if (
  //     !isCameraPermitted &&
  //     Platform.OS === 'android' &&
  //     Platform.Version <= 33
  //   ) {
  //     Alert.alert(
  //       'Permission Denied',
  //       'Camera permission is required to use this feature.',
  //     );
  //     return;
  //   }

  //   const options = {
  //     mediaType: 'photo',
  //     maxWidth: 380,
  //     maxHeight: 300,
  //     quality: 1,
  //     saveToPhotos: true,
  //   };

  //   launchCamera(options, response => {
  //     if (response.didCancel) {
  //       console.log('User cancelled camera');
  //     } else if (response.errorCode) {
  //       console.log('Camera error: ', response.errorMessage);
  //       Alert.alert(
  //         'Error',
  //         response.errorMessage ||
  //           'An error occurred while accessing the camera.',
  //       );
  //     } else {
  //       console.log('Captured image:', response.assets);
  //       setImage(response.assets?.[0]);
  //       setModalVisible(false); // ✅ close modal here
  //     }
  //   });
  // };

  const gallery = async () => {
    console.log('Gallery');
    let options = {
      mediaType: 'photo',
      maxWidth: 380,
      maxHeight: 300,
      quality: 1,
    };
    launchImageLibrary(options, response => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.errorCode) {
        console.log('Gallery Error: ', response.errorMessage);
        Alert.alert('Error', response.errorMessage || 'Gallery error');
      } else {
        console.log('Selected Image: ', response.assets);
        setImage(response.assets?.[0]);
        setModalVisible(false); // ✅ close modal here
      }
    });
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}>
      <ScrollView
        style={{flex: 1}}
        contentContainerStyle={{flexGrow: 1, paddingBottom: 20}}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={true}>
        <View style={styles.inner}>
          <Text style={styles.heading}>ChatScreen</Text>
          <View style={styles.flexGrow} />

          {name.trim().length > 0 && (
            <View style={styles.chatContainer}>
              <View style={styles.userBubble}>
                <Text style={styles.bubbleText}>{name}</Text>
              </View>
              <View style={styles.botBubble}>
                <Text style={styles.bubbleText}>
                  This is a response to your query.
                </Text>
              </View>
            </View>
          )}

          {/* {image && <Image source={{uri: image.uri}} style={styles.image} />} */}
          {video && (
            <View style={{marginVertical: 20, position: 'relative'}}>
              <VideoPlayer
                ref={playerRef}
                source={{uri: video.uri}}
                style={styles.videoPlayer}
                resizeMode="contain"
                onError={e => console.log(e)}
                showDuration={true}
              />
              <Text
                style={{
                  position: 'absolute',
                  bottom: 80,
                  right: 10,
                  color: 'white',
                  backgroundColor: 'rgba(0,0,0,0.6)',
                  paddingHorizontal: 8,
                  paddingVertical: 4,
                  borderRadius: 6,
                  fontSize: 14,
                }}>
                {dateTime} bbjb| {location}
              </Text>
            </View>
          )}

          <View style={styles.textContainer}>
            <View style={styles.inputWrapper}>
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Enter your query"
                style={styles.textinput}
                placeholderTextColor="grey"
                multiline
                scrollEnabled
                textAlignVertical="top"
              />
              <TouchableOpacity
                onPress={() => console.log('emoji')}
                style={styles.emojiIcon}>
                <Icon name="add-reaction" size={25} color="#666666" />
              </TouchableOpacity>

              <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => {
                  Alert.alert('Modal has been closed.');
                  setModalVisible(!modalVisible);
                }}>
                <View style={styles.centeredView}>
                  <View style={styles.modalView}>
                    <Pressable onPress={startRecording}>
                      <Text style={styles.textStyle}>Camera</Text>
                    </Pressable>

                    <Pressable onPress={gallery}>
                      <Text style={styles.textStyle}>Gallery</Text>
                    </Pressable>

                    <Pressable onPress={() => setModalVisible(!modalVisible)}>
                      <Text style={styles.textStyle}>Cancel</Text>
                    </Pressable>
                  </View>
                </View>
              </Modal>

              {name.trim().length > 0 ? (
                <Animated.View style={[styles.attachIcon, {left: attachAnim}]}>
                  <TouchableOpacity onPress={() => console.log('attachement')}>
                    {/* style={styles.attachIcon} */}
                    <Icon name="attach-file" size={25} color="#666666" />
                  </TouchableOpacity>
                </Animated.View>
              ) : (
                <>
                  <TouchableOpacity
                    onPress={() => console.log('attachement')}
                    style={styles.attachIcon}>
                    <Icon name="attach-file" size={25} color="#666666" />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => console.log('rupay')}
                    style={styles.rupayIcon}>
                    <Icon name="currency-rupee" size={25} color="#666666" />
                  </TouchableOpacity>

                  <TouchableOpacity
                    //onPress={gallery}
                    onPress={() => setModalVisible(true)}
                    style={styles.photoIcon}>
                    <Icon name="photo-camera" size={25} color="#666666" />
                  </TouchableOpacity>
                </>
              )}
            </View>

            {/* Send / Mic Icon (optional) */}
            <TouchableOpacity
              onPress={
                name.trim().length > 0 ? handleSubmit : () => console.log('mic')
              }>
              <View style={styles.sendIcon}>
                <Icon
                  name={name.trim().length > 0 ? 'send' : 'mic'}
                  size={22}
                  color="#ffffff"
                  style={{margin: 11}}
                />
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
export default ChatScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 10,
  },
  inner: {
    flex: 1,
  },
  heading: {
    alignSelf: 'center',
    fontSize: 25,
    fontWeight: '500',
    margin: 20,
  },
  response: {
    justifyContent: 'flex-end',
    marginLeft: 300,
    fontSize: 18,
    fontWeight: '500',
    color: 'black',
    width: '100%',
    height: 500,
    backgroundColor: '#48d1cc',
  },
  textinput: {
    fontSize: 17,
    fontWeight: '400',
    color: 'black',
    borderColor: 'white',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 50, // space for the emoji icon on the left
    paddingRight: 10,
    //paddingRight: 120, // space for attach, rupee, camera
    paddingVertical: 12,
    width: '100%',
    backgroundColor: 'white', // Optional: ensures contrast
    maxHeight: 150, // Limit max height
    minHeight: 48, // Optional: minimum height
  },
  emojiPickerContainer: {
    height: 300,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderColor: '#ccc',
    marginTop: 10,
  },
  textContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  inputWrapper: {
    position: 'relative',
    flex: 1,
    justifyContent: 'center',
  },
  emojiIcon: {
    position: 'absolute',
    left: 10,
    top: '50%',
    transform: [{translateY: -12}],
    padding: 0, // Increases touchable area
    zIndex: 2,
  },
  sendIcon: {
    borderRadius: 25,
    borderColor: '#00b33c',
    borderWidth: 1,
    position: 'relative',
    backgroundColor: '#00b33c',
    height: 45,
    width: 45,
  },
  attachIcon: {
    position: 'absolute',
    left: 260,
    top: '50%',
    transform: [{translateY: -12}],
    padding: 0, // Increases touchable area
    zIndex: 2,
  },
  rupayIcon: {
    position: 'absolute',
    left: 285,
    top: '50%',
    transform: [{translateY: -12}],
    padding: 0, // Increases touchable area
    zIndex: 2,
  },
  photoIcon: {
    position: 'absolute',
    left: 315,
    top: '50%',
    transform: [{translateY: -12}],
    padding: 0, // Increases touchable area
    zIndex: 2,
  },
  flexGrow: {
    flex: 1,
  },
  chatContainer: {
    flex: 1,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginBottom: 10,
  },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: '#00b33c',
    borderRadius: 12,
    padding: 10,
    maxWidth: '80%',
    marginBottom: 5,
  },
  botBubble: {
    alignSelf: 'flex-start',
    backgroundColor: '#e6e6e6',
    borderRadius: 12,
    padding: 10,
    maxWidth: '80%',
  },
  bubbleText: {
    fontSize: 16,
    color: '#000',
  },
  image: {
    flex: 1,
    alignSelf: 'flex-end',
    width: 250,
    height: 200,
    borderRadius: 20,
    marginBottom: 20,
    margin: 10,
  },
  centeredView: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    marginBottom: 100,
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 30,
    alignItems: 'flex-end',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
  },
  textStyle: {
    color: 'black',
    fontWeight: '400',
    textAlign: 'center',
    margin: 10,
    fontSize: 18,
    borderBottomWidth: 1,
    borderColor: 'grey',
    width: '80%',
    marginBottom: 10,
  },
  emojiButton: {
    padding: 8,
  },
  recordButton: {
    marginTop: 20,
    alignSelf: 'center',
    backgroundColor: 'red',
    padding: 15,
    borderRadius: 50,
  },
  videoPlayer: {
    width: '100%',
    height: 250,
    backgroundColor: 'rgba(164, 212, 235, 1)',
    borderRadius: 10,
  },
});
