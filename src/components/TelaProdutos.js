import React from "react";
import {TouchableOpacity } from "react-native";
import { StyleSheet, Text, View, Image} from "react-native";
import Icon from "react-native-vector-icons/FontAwesome";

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
                    <Text style={styles.title}>Monkey D Luffy</Text>
                    <Text style={styles.titleAnime}>One Piece</Text>

                <View style={{flexDirection:"row", justifyContent:"space-around", marginTop:10}}>
                    <TouchableOpacity style={styles.button}><Text style={styles.textButton}>View Details</Text></TouchableOpacity>   
                    <TouchableOpacity style={styles.button}><Text style={styles.textButton}>To Cart</Text></TouchableOpacity>   
                </View>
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
        backgroundColor:"white",
        paddingBottom:20
    },
    img:{
        borderTopRightRadius:10,
        borderTopLeftRadius:10,
        height:200, 
        width:"100%"
    },
    title:{
        fontSize:20, 
        textAlign:"center", 
        fontWeight:500
    }, 
    titleAnime:{
        color:"#ccc",
        textAlign:"center", 
    },
    button:{
        backgroundColor:"#c3155c",
        padding:10,
        width:"30%",
    },
    textButton:{
        color:"white", 
        textAlign:"center",
        fontWeight:"700"
    }
})