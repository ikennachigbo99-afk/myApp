import { Href, router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function WelcomeScreen() {
  const navButton = [
    {
      id: "1",
      title: "Continue with Email",
      icon: require("../../assets/images/mail.png.png"),
    },
    {
      id: "2",
      title: "Continue with Google",
      icon: require("../../assets/images/google.png.png"),
    },
    {
      id: "3",
      title: "Continue with Apple",
      icon: require("../../assets/images/apple.png.png"),
    },
  ];

  return (
    <View style={style.root}>
      <StatusBar />
      <View style={style.one}>
        <Pressable>
          <Image
            style={{ width: 40, height: 40 }}
            source={require("../../assets/images/message.png.png")}
          />
        </Pressable>
      </View>
      <View>
        <Image
          style={{ height: 250, width: 220 }}
          source={require("../../assets/images/dp.png.png")}
        />
      </View>
      <View style={style.two}>
        <Text
          style={{
            fontWeight: 700,
            fontSize: 30,
            textAlign: "center",
            width: 300,
            marginBottom: 20,
          }}
        >
          Welcome to the Future of finance
        </Text>
        <Text
          style={{
            textAlign: "center",
            fontSize: 15,
            fontWeight: 500,
            color: "grey",
          }}
        >
          To get started create an account, if you alraedy have an account we
          will log you in
        </Text>
      </View>
      <View
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 10,
          marginTop: 30,
        }}
      >
        {navButton.map((items, idx) => {
          if (items.title === "Continue with Email") {
            return (
              <View key={items.id}>
                <Pressable
                  onPress={() => {
                    router.push("/email" as Href);
                  }}
                  style={{
                    width: 300,
                    backgroundColor: "#0096fa",
                    paddingVertical: 15,
                    borderRadius: 50,
                    display: "flex",
                    flexDirection: "row",
                    gap: 10,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Image
                    style={{ width: 30, height: 30 }}
                    source={items.icon}
                  />
                  <Text
                    style={{ color: "#fff", fontWeight: 700, fontSize: 16 }}
                  >
                    {items.title}
                  </Text>
                </Pressable>
              </View>
            );
          } else {
            return (
              <View key={items.id}>
                <Pressable
                  style={{
                    width: 300,
                    backgroundColor: "#d2d2d2",
                    paddingVertical: 15,
                    borderRadius: 50,
                    display: "flex",
                    flexDirection: "row",
                    gap: 10,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Image
                    style={{ width: 30, height: 30 }}
                    source={items.icon}
                  />
                  <Text
                    style={{ color: "#fff", fontWeight: 700, fontSize: 16 }}
                  >
                    {items.title}
                  </Text>
                </Pressable>
              </View>
            );
          }
        })}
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
  one: {
    width: "100%",
    display: "flex",
    alignItems: "flex-end",
    padding: 20,
  },
  two: {
    width: 350,
    textAlign: "center",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 25,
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