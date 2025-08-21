import React from "react";
import { View, StyleSheet } from "react-native";
import { WebView } from "react-native-webview";

type Props = {
  uri: string;
};

const WebPageViewer: React.FC<Props> = ({ uri }) => {
  return (
    <View style={styles.container}>
      <WebView source={{ uri }} style={styles.webview} javaScriptEnabled domStorageEnabled startInLoadingState />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  webview: {
    flex: 1,
  },
});

export default WebPageViewer;
