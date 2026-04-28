import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function WalletScreen() {
  const bott = [
    {
      id: "1",
      title: "Add Fund",
      icon: require("../../assets/images/add.png.png"),
    },
    {
      id: "2",
      title: "withdraw",
      icon: require("../../assets/images/withdraw.png.png"),
    },
    {
      id: "3",
      title: "Swap",
      icon: require("../../assets/images/swap.png.png"),
    },
    {
      id: "4",
      title: "Statement",
      icon: require("../../assets/images/statement.png.png"),
    },
  ];

  const complete = [
    {
      id: "1",
      initials: "N",
      title: "CNGN",
      content: "Complaint Naira",
      first: "1,200.00",
      second: "=1,200",
      color: "purple",
    },
    {
      id: "2",
      initials: "T",
      title: "USDT",
      content: "Tether USD",
      first: "1,200.00",
      second: "=1,200",
      color: "green",
    },
    {
      id: "3",
      initials: "$",
      title: "USDC",
      content: "USD Coin",
      first: "1,200.00",
      second: "=1,200",
      color: "#4491b2",
    },
  ];

  const [showBalance, setShowBalance] = useState(false);
  const [showEye, setShowEye] = useState(false);

  return (
    <View style={style.root}>
      <StatusBar />
      <Text style={{ fontWeight: 800, fontSize: 33, width: "100%" }}>
        Wallets
      </Text>
      <View style={style.one}>
        <View
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
            flexDirection: "row",
            paddingRight: 20,
          }}
        >
          <Text style={{ fontWeight: 500, fontSize: 17, color: "#fff" }}>
            My Asset Portfolio
          </Text>
          <Pressable
            onPress={() => {
              setShowBalance(!showBalance);
              setShowEye(!showEye);
            }}
          >
            {" "}
            <Image
              style={{ width: 20, height: 20, tintColor: "#fff" }}
              source={
                showEye
                  ? require("../../assets/images/eyeO.png.png")
                  : require("../../assets/images/eyeC.png.png")
              }
            />
          </Pressable>
        </View>
        <Text style={{ fontWeight: 800, fontSize: 34, color: "#fff" }}>
          {showBalance ? "$ 12,480.22" : "******"}
        </Text>
      </View>
      <View
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
        }}
      >
        {bott.map((items, idx) => {
          return (
            <View style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <Pressable
                style={{
                  width: 65,
                  backgroundColor: "#b5b5b5",
                  height: 65,
                  borderRadius: 15,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Image
                  style={{ width: 30, height: 30, tintColor: "blue" }}
                  source={items.icon}
                />
              </Pressable>
              <Text style={{ fontWeight: 500 }}>{items.title}</Text>
            </View>
          );
        })}
      </View>
      <View
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "row",
          gap: 10,
          marginTop: 20,
          backgroundColor: "#b5b5b5",
          height: 40,
          borderRadius: 50,
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Pressable
          style={{
            backgroundColor: "blue",
            height: "80%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            width: "30%",
            borderRadius: 50,
            marginLeft: 5,
          }}
        >
          <Text style={{ color: "#fff", fontWeight: 500 }}>Stablecoins</Text>
        </Pressable>
        <Pressable
          style={{
            height: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            width: "30%",
            borderRadius: 50,
          }}
        >
          <Text style={{ color: "#fff", fontWeight: 500 }}>Utility</Text>
        </Pressable>
        <Pressable
          style={{
            height: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            width: "30%",
            borderRadius: 50,
          }}
        >
          <Text style={{ color: "#fff", fontWeight: 500 }}>Memes🔥</Text>
        </Pressable>
      </View>
      <View
        style={{
          width: "100%",
          height: 65,
          marginTop: 20,
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        {complete.map((items, idx) => {
          return (
            <View
              key={items.id}
              style={{
                width: "100%",
                height: 65,
                marginTop: 20,
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <View
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <View
                  style={{
                    width: 60,
                    height: 60,
                    backgroundColor: items.color,
                    borderRadius: 50,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Text
                    style={{ color: "#fff", fontWeight: 600, fontSize: 23 }}
                  >
                    {items.initials}
                  </Text>
                </View>
                <View style={{ gap: 4 }}>
                  <Text style={{ fontWeight: 700, fontSize: 20 }}>
                    {items.title}
                  </Text>
                  <Text style={{ fontWeight: 500, fontSize: 14 }}>
                    {items.content}
                  </Text>
                </View>
              </View>
              <View
                style={{
                  display: "flex",
                  alignItems: "center",
                  height: "100%",
                  justifyContent: "center",
                  flexDirection: "row",
                  gap: 7,
                }}
              >
                <View>
                  <Text style={{ fontWeight: 700, fontSize: 18 }}>
                    {items.first}
                  </Text>
                  <Text style={{ fontSize: 14, textAlign: "right" }}>
                    {items.second}
                  </Text>
                </View>
                <Pressable style={{ backgroundColor: "#b5b5b5", width: 30, height: 30, borderRadius: 50, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Text style={{ fontWeight: 800, color: "grey", fontSize: 17 }}> {">"} </Text>
                </Pressable>
              </View>
            </View>
          );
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
    // background
  },
  one: {
    width: "100%",
    height: 130,
    backgroundColor: "blue",
    borderRadius: 10,
    gap: 10,
    marginTop: 20,
    marginBottom: 10,
    paddingLeft: 20,
    justifyContent: "center",
  },
});