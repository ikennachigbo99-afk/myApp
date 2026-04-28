import { router, type Href } from "expo-router";
import { StatusBar } from "expo-status-bar";
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function EmailScreen() {
  return (
    <View style={style.root}>
      <StatusBar />
      <View style={style.first}>
        <Text style={style.firstText}>Welcome</Text>
        <Pressable>
          <Image
            source={require("../../assets/images/message.png.png")}
            style={{ width: 40, height: 40 }}
          />
        </Pressable>
      </View>
      <Text style={style.secondText}>Enter your email address</Text>
      <View style={style.emailContainer}>
        <Text style={{ color: "grey" }}>Email</Text>
        <TextInput placeholder="✉️ Enter your email" style={style.input} />
      </View>
      <View style={{ width: "100%", height: 50 }}>
        <Pressable
          onPress={() => {
            router.push("/(auth)/login" as Href);
          }}
          style={{
            width: "100%",
            display: "flex",
            alignItems: "flex-start",
            paddingHorizontal: 20,
          }}
        >
          <View
            style={{
              backgroundColor: "blue",
              width: "100%",
              borderRadius: 50,
              padding: 15,
              display: "flex",
              alignItems: "center",
            }}
          >
            <Text style={{ color: "#fff", fontWeight: 600, fontSize: 17 }}>
              Continue
            </Text>
          </View>
        </Pressable>
      </View>
      <View
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          marginTop: 20,
          gap: 5,
        }}
      >
        <Image
          style={{ width: 20, height: 20 }}
          source={require("../../assets/images/protect.png.png")}
        />
        <Text>Deposite insured by | </Text>
        <View style={style.tidal}>
          <Text style={{ color: "white", fontSize: 12 }}> ~~~ tidal</Text>
        </View>
      </View>
      <View style={{ width: 300, marginVertical: 15 }}>
        <Text style={{ fontWeight: 300, textAlign: "center" }}>Backed By:</Text>
      </View>
      <View>
        <Text style={{ color: "grey" }}>Google for STARTUPS ⬥BINANCE</Text>
      </View>
    </View>
  );
}

const style = StyleSheet.create({
  root: {
    width: "100%",
    height: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  first: {
    display: "flex",
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    padding: 20,
  },
  firstText: {
    fontSize: 24,
    fontWeight: "bold",
  },
  secondText: {
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "left",
    width: "100%",
    paddingLeft: 20,
  },
  input: {
    width: 300,
    height: 40,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    paddingHorizontal: 10,
    marginTop: 10,
    color: "grey",
  },
  emailContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    width: "100%",
    paddingLeft: 20,
    paddingVertical: 25,
  },
  tidal: {
    height: 20,
    backgroundColor: "#464285",
    width: 70,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 5,
  },
});