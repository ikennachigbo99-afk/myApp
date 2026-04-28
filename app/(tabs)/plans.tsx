import { StatusBar } from "expo-status-bar";
import { Image, StyleSheet, Text, View, Pressable } from "react-native";

export default function PlansScreen() {
  const firstContainer = [
    {
      id: "1",
      title: "Create Plan",
      description: "Ceate a new fixed savings plan",
      icon: require("../../assets/images/piggy.png.png"),
    },
    {
      id: "2",
      title: "Interest Calculator",
      description: "Calculate the interest on your savings",
      icon: require("../../assets/images/calc.png.png"),
    },
  ];

  return (
    <View style={style.root}>
      <StatusBar />
      <Text style={{ width: "100%", fontSize: 40, fontWeight: 700 }}>
        Plans
      </Text>
      <View style={style.one}>
        <Text style={{ color: "#fff", fontWeight: 500 }}>SAVINGS PLANS</Text>
        <Text style={{ color: "#fff", fontWeight: 900, fontSize: 33 }}>
          USD 0.00
        </Text>
      </View>
      <View
        style={{
          display: "flex",
          flexDirection: "row",
          marginTop: 20,
          width: "100%",
          gap: 10,
        }}
      >
        {firstContainer.map((items, idx) => {
          if (items.title === "Create Plan") {
            return (
              <Pressable
                key={items.id}
                style={{
                  width: "49%",
                  height: 170,
                  display: "flex",
                  gap: 10,
                  paddingTop: 10,
                  borderRadius: 15,
                  borderColor: "#e88f47",
                  borderWidth: 2,
                  paddingHorizontal: 10,
                }}
              >
                <View style={{ backgroundColor: "#f6d1b2", display: "flex", justifyContent: "center", alignItems: "center", width: 60, height: 50, borderRadius: 13 }}>
                  <Image style={{ width: 30, height: 30, tintColor: "#e88f47" }} source={items.icon} />
                </View>
                <Text
                  style={{ fontWeight: 800, fontSize: 18, color: "#e88f47" }}
                >
                  {items.title}
                </Text>
                <Text style={{ fontSize: 14, color: "grey", fontWeight: 500 }}>
                  {items.description}
                </Text>
              </Pressable>
            );
          } else {
            return (
              <Pressable
                key={items.id}
                style={{
                  width: "49%",
                  height: 170,
                  display: "flex",
                  gap: 10,
                  paddingTop: 10,
                  borderRadius: 15,
                  borderColor: "#1f3de7",
                  borderWidth: 2,
                  paddingHorizontal: 10,
                }}
              >
                <View  style={{ backgroundColor: "#919fea", display: "flex", justifyContent: "center", alignItems: "center", width: 60, height: 50, borderRadius: 13 }}>
                  <Image style={{ width: 35, height: 35, tintColor: "#1f3de7" }} source={items.icon} />
                </View>
                <Text
                  style={{ fontWeight: 800, fontSize: 18, color: "#1f3de7" }}
                >
                  {items.title}
                </Text>
                <Text style={{ fontSize: 14, color: "grey", fontWeight: 500 }}>
                  {items.description}
                </Text>
              </Pressable>
            );
          }
        })}
      </View>
      <Text
        style={{
          color: "grey",
          fontWeight: 600,
          fontSize: 15,
          textAlign: "left",
          width: "100%",
          marginTop: 20,
          marginBottom: 10
        }}
      >
        ALL SAVINGS PLANS
      </Text>
      <View style={style.two}>
        <View
          style={{
            width: "49%",
            height: 170,
            display: "flex",
            gap: 10,
            paddingTop: 10,
            borderRadius: 15,
            borderColor: "grey",
            borderWidth: 2,
            paddingHorizontal: 10,
            justifyContent: "space-between",
            paddingBottom: 20
          }}
        >
          <Text style={{ color: "grey", fontWeight: 700, fontSize: 13 }}>
            FLEXIBLE SAVINGS
          </Text>
          <Text style={{ fontWeight: 800, fontSize: 33 }}>$0.00</Text>
          <Pressable
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: 10,
              width: "100%",
            }}
          >
            <View style={{ backgroundColor: "blue", display: "flex", justifyContent: "center", alignItems: "center", width: 35, height: 35, borderRadius: 50 }}>
              <Image
              style={{ width: 20, height: 20, tintColor: "#fff" }}
              source={require("../../assets/images/add.png.png")}
            />
            </View>
            <Text style={{ fontWeight: 800, fontSize: 12 }}>ADD FUNDS</Text>
          </Pressable>
        </View>
        <View
          style={{
            width: "49%",
            height: 170,
            display: "flex",
            gap: 10,
            paddingTop: 10,
            borderRadius: 15,
            borderColor: "grey",
            borderWidth: 2,
            paddingHorizontal: 10,
            justifyContent: "space-between",
            paddingBottom: 20
          }}
        >
          <Text style={{ color: "grey", fontWeight: 700, fontSize: 13 }}>
            FIXED SAVINGS
          </Text>
          <Text style={{ fontWeight: 800, fontSize: 33 }}>$0.00</Text>
          <Pressable
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: 10,
              width: "100%",
            }}
          >
            <View style={{ backgroundColor: "blue", display: "flex", justifyContent: "center", alignItems: "center", width: 35, height: 35, borderRadius: 50 }}>
              <Image
              style={{ width: 20, height: 20, tintColor: "#fff" }}
              source={require("../../assets/images/menu2.png.png")}
            />
            </View>
            <Text style={{ fontWeight: 800, fontSize: 12 }}>
              VIEW ALL PLANS
            </Text>
          </Pressable>
        </View>
      </View>
      <View style={{ marginTop: 25, gap: 10,width: "100%" }}>
        <Text style={{ fontWeight: 600, fontSize: 15, color: "grey" }}>TODAY'S RATE</Text>
        <Text style={{ fontWeight: 400, fontSize: 13, color: "grey" }}>This rate is updated daily (Apr 13, 2026 02:43 AM)</Text>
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
    height: 100,
    backgroundColor: "blue",
    gap: 10,
    marginTop: 20,
    marginBottom: 10,
    borderRadius: 10,
    paddingLeft: 20,
    justifyContent: "center",
  },
  two: {
    display: "flex",
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-between",
  },
});