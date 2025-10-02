import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import TelaLogin from "./components/TelaLogin";
import TelaProdutos from "./components/TelaProdutos";

function App(){
    return(
        <SafeAreaView style={{flex:1}}>
            <TelaProdutos/>
        </SafeAreaView>
    )
}

export default App;

