import {
  StyleSheet,
  Text,
  Alert,
  View,
  Platform,
  TouchableOpacity,
  PermissionsAndroid,
} from 'react-native';
import React, {useRef, useState, useEffect} from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {launchCamera} from 'react-native-image-picker';
import Geolocation from 'react-native-geolocation-service';
import VideoPlayer from 'react-native-video-player';

function RecordVideo() {
  const playerRef = useRef(null);
  const [location, setLocation] = useState('');
  const [dateTime, setDateTime] = useState('');
  const [video, setVideo] = useState(null); // ✅ store video instead of image

  // ✅ Request Location Permission
  const requestLocationPermission = async () => {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: 'Location Permission',
          message: 'This app needs access to your location',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        },
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    } catch (err) {
      console.warn('Location permission error:', err);
      return false;
    }
  };

  // ✅ Start watching location + date/time
  useEffect(() => {
    const getLiveLocation = async () => {
      const hasPermission = await requestLocationPermission();
      if (!hasPermission) return;

      Geolocation.watchPosition(
        pos => {
          const {latitude, longitude} = pos.coords;
          setLocation(
            `Lat: ${latitude.toFixed(4)}, Lng: ${longitude.toFixed(4)}`,
          );
          setDateTime(new Date().toLocaleString());
        },
        error => {
          console.log(error);
          Alert.alert('Error', 'Unable to fetch location');
        },
        {enableHighAccuracy: true, distanceFilter: 0, interval: 5000},
      );
    };

    getLiveLocation();
  }, []);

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
        Alert.alert('Success', 'Video saved to gallery 🎥');
      }
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Record Video</Text>
      {video && (
        <View style={{ flex: 1, position: 'relative'}}>
          <VideoPlayer
            ref={playerRef}
            source={{uri: video.uri}}
            style={styles.videoPlayer}
            resizeMode="contain"
            onError={e => console.log(e)}
            showDuration={true}
            autoplay={true}
          />
          {/* Overlay date, time, and location on video */}
          <Text style={styles.overlayText}>
            {dateTime}
            {'\n'}
            {location}
          </Text>
          
        </View>
      )}
      {/* Record Button */}
      <TouchableOpacity onPress={startRecording} style={styles.recordButton}>
        <Icon name="photo-camera" size={50} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

export default RecordVideo;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 10,
  },
  heading: {
    alignSelf: 'center',
    fontSize: 25,
    fontWeight: '500',
    margin: 20,
  },
  overlayText: {
    position: 'absolute',
    bottom: 80,
    right: 10,
    color: 'white',
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    fontSize: 14,
    textAlign: 'right',
  },
recordButton: {
  position: 'absolute',
  bottom: 20,       // float above bottom
  alignSelf: 'center',
  width: 80,
  height: 80,
  borderRadius: 40,
  backgroundColor: '#ff4d4d',
  justifyContent: 'center',
  alignItems: 'center',
  elevation: 6,      // Android shadow
  shadowColor: '#fff',
  shadowOpacity: 0.3,
  shadowOffset: {width: 0, height: 3},
  shadowRadius: 4,
},
  videoPlayer: {
     width: '100%',
    height: '100%', 
    backgroundColor: '#fff',
    borderRadius: 10,
  },
});
