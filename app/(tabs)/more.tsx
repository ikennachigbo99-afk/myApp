import { StatusBar } from "expo-status-bar";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { router, type Href } from "expo-router";

export default function MoreScreen() {
  const settingBot = [
    {
      id: "1",
      icon: require("../../assets/images/profile.png.png"),
      name: "Account Settings",
      word: "Edit your profile and next of kin",
      push: ">",
    },
    {
      id: "2",
      icon: require("../../assets/images/verify.png.png"),
      name: "Verify Phone Number",
      word: "Enable OTP notifications",
      push: ">",
    },
    {
      id: "3",
      icon: require("../../assets/images/wallet.png.png"),
      name: "KYC Verification",
      word: "Complete your KYC",
      push: ">",
    },
    {
      id: "4",
      name: "Support",
      word: "Chat with our support agents",
      icon: require("../../assets/images/message.png.png"),
      push: ">",
    },
    {
      id: "5",
      icon: require("../../assets/images/bio.png.png"),
      name: "Biometrics",
      word: "Enable Secure Login",
      //   push: ">",
    },
    {
      id: "6",
      icon: require("../../assets/images/shield.png.png"),
      name: "Security",
      word: "Add an extra layer of security",
      push: ">",
    },
  ];

  return (
    <View style={style.root}>
      <StatusBar />
      <View style={style.one}>
        <Text style={{ fontWeight: 800, fontSize: 40 }}>Account</Text>
        <Pressable>
          <Image
            style={{ width: 30, height: 30 }}
            source={require("../../assets/images/menu2.png.png")}
          />
        </Pressable>
      </View>
      <View
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          marginVertical: 20,
        }}
      >
        <View style={style.first}>
          <Pressable>
            <Image
              style={{ width: 70, height: 70 }}
              source={require("../../assets/images/profile.png.png")}
            />
          </Pressable>
          <Text style={{ fontWeight: 600, fontSize: 18 }}>@Chigbo_Ikenna</Text>
        </View>
        <Pressable
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Image
            style={{ width: 25, height: 25 }}
            source={require("../../assets/images/copy.png.png")}
          />
        </Pressable>
      </View>
      <View
        style={{
          width: "100%",
          height: 110,
          backgroundColor: "blue",
          borderRadius: 15,
          display: "flex",
          justifyContent: "space-between",
          flexDirection: "row",
          padding: 20,
          alignItems: "center",
        }}
      >
        <View style={{ gap: 15 }}>
          <Text style={{ color: "#fff", fontWeight: 600, fontSize: 28 }}>
            Referral
          </Text>
          <Text style={{ color: "#fff", fontSize: 15 }}>
            Refer friends and earn points
          </Text>
        </View>
        <View
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: 30,
          }}
        >
          <Image
            style={{ width: 30, height: 30, tintColor: "#fff" }}
            source={require("../../assets/images/trophy.png.png")}
          />
          <Pressable onPress={() => {router.push("/(tabs)/referral" as Href)}}>
            <Text style={{ color: "#fff", fontWeight: 600, fontSize: 20 }}>
              {" "}
              {">"}{" "}
            </Text>
          </Pressable>
        </View>
      </View>
      <View style={style.second}>
        {settingBot.map((items, idx) => {
          if (items.push === ">") {
            return (
              <View key={items.id}>
                <View style={style.third}>
                  <View
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 5,
                    }}
                  >
                    <View
                      style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        width: 50,
                        height: 50,
                        borderRadius: 15,
                        backgroundColor: "#b5b5b5",
                      }}
                    >
                      <Image
                        style={{ width: 30, height: 30, tintColor: "blue" }}
                        source={items.icon}
                      />
                    </View>
                    <View>
                      <Text
                        style={{ color: "#fff", fontWeight: 600, fontSize: 18 }}
                      >
                        {items.name}
                      </Text>
                      <Text style={{ color: "grey", fontSize: 12 }}>
                        {items.word}
                      </Text>
                    </View>
                  </View>
                  <Pressable
                    style={{
                      height: 30,
                      width: 30,
                      backgroundColor: "gray",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      borderRadius: 50,
                    }}
                  >
                    {" "}
                    <Text style={{ color: "lightgrey", fontWeight: 500 }}>
                      {items.push}
                    </Text>
                  </Pressable>
                </View>
              </View>
            );
          } else {
            return (
              <View key={items.id}>
                <View style={style.third}>
                  <View
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 5,
                    }}
                  >
                    <View
                      style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        width: 50,
                        height: 50,
                        borderRadius: 15,
                        backgroundColor: "#b5b5b5",
                      }}
                    >
                      <Image
                        style={{ width: 30, height: 30, tintColor: "blue" }}
                        source={items.icon}
                      />
                    </View>
                    <View>
                      <Text
                        style={{ color: "#fff", fontWeight: 600, fontSize: 18 }}
                      >
                        {items.name}
                      </Text>
                      <Text style={{ color: "grey", fontSize: 12 }}>
                        {items.word}
                      </Text>
                    </View>
                  </View>
                  <Pressable
                    style={{
                      height: 30,
                      width: 70,
                      backgroundColor: "gray",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "flex-start",
                      borderRadius: 50,
                    }}
                  >
                    {" "}
                    <View
                      style={{
                        height: "80%",
                        width: 40,
                        backgroundColor: "white",
                        borderRadius: 50,
                        marginLeft: 2,
                      }}
                    ></View>
                  </Pressable>
                </View>
              </View>
            );
          }
        })}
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
    padding: 20,
    backgroundColor: "#fff",
  },
  one: {
    width: "100%",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  first: {
    display: "flex",
    alignItems: "center",
    gap: 5,
    flexDirection: "row",
  },
  second: {
    marginTop: 15,
    width: "100%",
    backgroundColor: "lightgrey",
    height: 540,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "grey",
  },
  third: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
  },
});