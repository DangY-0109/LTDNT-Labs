import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  SafeAreaView,
  StatusBar,
} from 'react-native';

export default function Index() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        backgroundColor="#FF8C00"
        barStyle="dark-content"
      />

      {/* Thanh tiêu đề */}
      <View style={styles.appBar}>
        <Text style={styles.appBarTitle}>I Am Rich</Text>
      </View>

      {/* Nội dung chính */}
      <View style={styles.content}>
        <Image
          source={require('../../images/diamond.png')}
          style={styles.image}
          resizeMode="contain"
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF7FF',
  },

  appBar: {
    height: 56,
    backgroundColor: '#FF8C00',
    justifyContent: 'center',
    alignItems: 'center',

    // Tạo cảm giác giống AppBar của Flutter
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },

  appBarTitle: {
    fontSize: 18,
    fontWeight: '400',
    color: '#000000',
  },

  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  image: {
    width: 250,
    height: 250,
  },
});