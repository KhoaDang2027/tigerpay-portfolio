import React, { useReducer, useRef, useState } from "react";
import { Pressable, ScrollView, StatusBar, StyleSheet, Text, TextInput, View } from "react-native";
const { applyTransfer, initialWallet, parseAmount } = require("./ledger");
const money = (cents) => "$" + (cents / 100).toFixed(2);

function reduce(state, action) {
  if (action.kind === "reset") return { wallet: initialWallet, error: "", status: "Demo reset." };
  try {
    const wallet = applyTransfer(state.wallet, action);
    return { wallet, error: "", status: action.kind === "top-up" ? "Demo funds added." : "Demo withdrawal recorded." };
  } catch (err) {
    return { ...state, error: err.message, status: "" };
  }
}

export default function App() {
  const [state, dispatch] = useReducer(reduce, { wallet: initialWallet, error: "", status: "" });
  const [amount, setAmount] = useState("");
  const seq = useRef(0);
  const send = (kind) => dispatch({ id: "demo-" + ++seq.current, kind, cents: parseAmount(amount) });
  return (
    <ScrollView contentContainerStyle={s.page} keyboardShouldPersistTaps="handled">
      <StatusBar barStyle="dark-content" />
      <Text style={s.kicker}>PORTFOLIO DEMO / MOBILE WALLET</Text>
      <Text accessibilityRole="header" style={s.title}>TigerPay Lab</Text>
      <Text style={s.sub}>React Native wallet sandbox. No real money.</Text>
      <View style={s.card}><Text style={s.white}>AVAILABLE DEMO BALANCE</Text><Text style={s.amount}>{money(state.wallet.balance)}</Text></View>
      <Text style={s.label}>Amount (USD)</Text>
      <TextInput accessibilityLabel="Amount in USD" value={amount} onChangeText={setAmount} keyboardType="decimal-pad" placeholder="e.g. 25.00" style={s.input} />
      <View style={s.row}>
        <Pressable accessibilityRole="button" style={[s.button,s.primary]} onPress={() => send("top-up")}><Text style={s.white}>Top up</Text></Pressable>
        <Pressable accessibilityRole="button" style={s.button} onPress={() => send("withdrawal")}><Text style={s.label}>Withdraw</Text></Pressable>
      </View>
      {!!state.error && <Text accessibilityLiveRegion="polite" style={s.error}>{state.error}</Text>}
      {!!state.status && <Text accessibilityLiveRegion="polite" style={s.sub}>{state.status}</Text>}
      <View style={s.row}><Text accessibilityRole="header" style={s.heading}>Activity</Text><Pressable accessibilityRole="button" onPress={() => {dispatch({kind:"reset"});setAmount("");}}><Text style={s.label}>Reset demo</Text></Pressable></View>
      {!state.wallet.entries.length && <Text style={s.sub}>No transactions yet.</Text>}
      {state.wallet.entries.map((e) => <View key={e.id} style={[s.row,s.item]}><Text>{e.kind === "top-up" ? "Top-up" : "Withdrawal"}</Text><Text style={s.label}>{e.kind === "top-up" ? "+" : "-"}{money(e.cents)}</Text></View>)}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  page:{padding:24,paddingTop:66,backgroundColor:"#f6f8f5",flexGrow:1}, kicker:{letterSpacing:2,color:"#246859",fontSize:10,fontWeight:"700"},
  title:{fontSize:39,color:"#10241f",fontWeight:"800",marginVertical:6},sub:{color:"#44645c",marginVertical:6},
  card:{backgroundColor:"#15463c",padding:22,borderRadius:20,marginVertical:18},white:{color:"#fff",fontWeight:"700"},amount:{color:"#fff",fontSize:40,fontWeight:"700",marginTop:6},
  label:{color:"#193b33",fontWeight:"700"}, input:{padding:14,borderWidth:1,borderColor:"#adc2b9",borderRadius:12,marginVertical:10,color:"#10241f",backgroundColor:"#fff"},
  row:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",gap:10,marginVertical:6},button:{flex:1,alignItems:"center",padding:14,borderRadius:12,backgroundColor:"#dcebe5"},primary:{backgroundColor:"#236757"},
  heading:{fontSize:23,fontWeight:"700",marginTop:12,color:"#10241f"},item:{paddingVertical:12,borderBottomWidth:1,borderColor:"#dae3dc"},error:{color:"#a32739",marginVertical:6}
});
