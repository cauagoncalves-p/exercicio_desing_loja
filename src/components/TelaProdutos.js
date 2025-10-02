import React from "react";
import { StyleSheet, Text, View, Image} from "react-native";
import Icon from "react-native-vector-icons/FontAwesome";
import { symbolName } from "typescript";

export default () => {
    return(
        <View style={styles.container}>
            <View style={styles.viewHeader}>
                <View style={{flexDirection:"row", alignItems:"center", gap:50}}>
                    <Icon name="navicon" style={styles.iconeMenu}/>
                    <Text style={styles.title}>Authenticate</Text>
                </View>
                <View>
                    <Icon name="shopping-cart" style={styles.iconeMenuCart}/>
                </View>
            </View>

            <View style={styles.view}>
                <View style={styles.viewBox}>
                    <Image source={require("../assets/one_piece.png")} style={styles.img}/>
                    <Text>OLA</Text>
                </View>
            </View>
        </View>
    )
  
}

const styles = StyleSheet.create({
    container:{
        backgroundColor:"#fff8ff",
        flex:1,
    },
    viewHeader:{
        backgroundColor:"#c3155c",
        padding:15,
        flexDirection:"row",
        alignItems:"center",
        gap:20,
        justifyContent:"space-between"
    },
    title:{
        fontSize:20,
        fontWeight:800,
        color:"white",
    }, 
    iconeMenu:{
        fontSize:20,
        color:"white",
    },    
    iconeMenuCart:{
        fontSize:25,
        color:"white"
    },
    view:{
        padding:30
    },
    viewBox:{
        backgroundColor:"white"
    },
    img:{
        borderTopRightRadius:10,
        borderTopLeftRadius:10,
        height:200, 
        width:400
    }
})