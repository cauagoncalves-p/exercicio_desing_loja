import React from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default () => {
    return(
        <View style={styles.container}>
            <Text style={styles.title}>Authenticate</Text>
            <View style={styles.viewBox}>
                <View style={styles.box}>
                    <View style={styles.boxInputs}>
                        <Text style={{fontWeight:700}}>E-mail</Text>
                        <TextInput style={styles.input}/>
                        <View style={styles.hr}/>
                    </View>
                    <View style={styles.boxInputs}>
                        <Text style={{fontWeight:700}}>Password</Text>
                        <TextInput/>
                        <View style={styles.hr}/>
                    </View>

                    <TouchableOpacity style={{backgroundColor:"#c3155c", padding:12, marginBottom:15, borderRadius:5, elevation:5}}><Text style={{textAlign:"center", color:"white", fontSize:15, fontWeight:600}}>LOGIN</Text></TouchableOpacity>
                    <TouchableOpacity style={{backgroundColor:"#ffc100",padding:12, borderRadius:5, elevation:5}}><Text style={{textAlign:"center", color:"white", fontSize:15, fontWeight:600}}>SWITCH TO SIGN UP</Text></TouchableOpacity>
                </View>
            </View>
        </View>
    )
  
}

const styles = StyleSheet.create({
    container:{
        backgroundColor:"#fff8ff",
        flex:1
    },
    title:{
        fontSize:20,
        fontWeight:800,
        color:"white",
        backgroundColor:"#c3155c",
        padding:15
    },
    viewBox:{
        height:"100%",
        padding:30
    },
    box:{
        backgroundColor:"white",
        margin: "auto",
        width:"100%",
        borderRadius:10,
        padding:15
    },
    boxInputs:{
        marginBottom:30
    },
    input:{
        flex:1,
    },
    hr:{
        borderBottomColor:"#ccc",
        borderWidth:0.5
    }
})