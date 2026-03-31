
// import { View,Text } from "react-native";

// export default function App(){
//   return <View style={{flex:1,backgroundColor:"plum"}}>
//     <View style={{width:200,height:200,backgroundColor:"lightblue"}}></View>
//     <View style={{width:200,height:200,backgroundColor:"lightgreen"}}></View>

//   </View>
// }


// import { View,Text,Image,ImageBackground} from "react-native";
// const logoImg=require("./assets/adaptive-icon.png")
// export default function App(){
//   return <View style={{flex:1,backgroundColor:"plum",padding:60}}>
//   <Text style={{fontSize:20}}><Text style={{color:"blue"}}>Hello</Text> Natives</Text>
//   {/* <Image style={{width:300,height:300}} source={logoImg} />
//   <Image source={{uri:"https://picsum.photos/300"}} style={{width:300,height:300}} /> */}
//   <ImageBackground source={logoImg}>
// <Text>Image text</Text>
//   </ImageBackground>
//   </View>
// }

// import { View,Text,Image,ImageBackground,ScrollView} from "react-native";
// const logoImg=require("./assets/adaptive-icon.png")
// export default function App(){
//   return (
//   <View style={{flex:1,backgroundColor:"plum",padding:80}}>
//     <ScrollView>
//   <Image style={{width:300,height:300}} source={logoImg} />
// <Text>
//   Proin porttitor, orci nec nonummy molestie, enim est eleifend mi, 
//   non fermentum diam nisl sit amet erat. Duis semper. Duis arcu massa,
//    scelerisque vitae, consequat in, pretium a, enim. Pellentesque congue.
//    Proin porttitor, orci nec nonummy molestie, enim est eleifend mi, non
//     fermentum diam nisl sit amet erat. Duis semper. Duis arcu massa, 
//     scelerisque vitae, consequat in, pretium a, enim. Pellentesque congue.
//     Proin porttitor, orci nec nonummy molestie, enim est eleifend mi,
//      non fermentum diam nisl sit amet erat. Duis semper. Duis arcu massa,
//       scelerisque vitae, consequat in, pretium a, enim. Pellentesque congue.
//       Proin porttitor, orci nec nonummy molestie, enim est eleifend mi,
//        non fermentum diam nisl sit amet erat. Duis semper. Duis arcu massa,
//         scelerisque vitae, consequat in, pretium a, enim. Pellentesque congue.
//         Proin porttitor, orci nec nonummy molestie, enim est eleifend mi, 
//   non fermentum diam nisl sit amet erat. Duis semper. Duis arcu massa,
//    scelerisque vitae, consequat in, pretium a, enim. Pellentesque congue.
//    Proin porttitor, orci nec nonummy molestie, enim est eleifend mi, non
//     fermentum diam nisl sit amet erat. Duis semper. Duis arcu massa, 
//     scelerisque vitae, consequat in, pretium a, enim. Pellentesque congue.
//     Proin porttitor, orci nec nonummy molestie, enim est eleifend mi,
//      non fermentum diam nisl sit amet erat. Duis semper. Duis arcu massa,
//       scelerisque vitae, consequat in, pretium a, enim. Pellentesque congue.
//       Proin porttitor, orci nec nonummy molestie, enim est eleifend mi,
//        non fermentum diam nisl sit amet erat. Duis semper. Duis arcu massa,
//         scelerisque vitae, consequat in, pretium a, enim. Pellentesque congue.
//         Proin porttitor, orci nec nonummy molestie, enim est eleifend mi, 
//   non fermentum diam nisl sit amet erat. Duis semper. Duis arcu massa,
//    scelerisque vitae, consequat in, pretium a, enim. Pellentesque congue.
//    Proin porttitor, orci nec nonummy molestie, enim est eleifend mi, non
//     fermentum diam nisl sit amet erat. Duis semper. Duis arcu massa, 
//     scelerisque vitae, consequat in, pretium a, enim. Pellentesque congue.
//     Proin porttitor, orci nec nonummy molestie, enim est eleifend mi,
//      non fermentum diam nisl sit amet erat. Duis semper. Duis arcu massa,
//       scelerisque vitae, consequat in, pretium a, enim. Pellentesque congue.
//       Proin porttitor, orci nec nonummy molestie, enim est eleifend mi,
//        non fermentum diam nisl sit amet erat. Duis semper. Duis arcu massa,
//         scelerisque vitae, consequat in, pretium a, enim. Pellentesque congue.
// </Text>
//   <Image style={{width:300,height:300}} source={logoImg} />
// </ScrollView>
//   </View>
//   )
// }

// import { View,Button, Pressable,Image,Text } from "react-native";
// const logoImg=require("./assets/adaptive-icon.png")
// export default function App(){
//   return (
//     <View style={{flex:1,backgroundColor:"lightgreen",padding:60}}>
// <Button
//   title="Enter"
//   onPress={() => console.log("button pressed")}
//   color="orange"
//   // backgroundColor="yellow"
//   // disabled
// />
// <Pressable onPress={()=>console.log("image pressed!")}>
// <Image style={{width:300,height:300}} source={logoImg} />
// </Pressable>
// <Pressable onPress={()=>console.log("text pressed!")}>
//   <Text>hello</Text>
// </Pressable>
//     </View>
//   )
// }

// import { useState } from "react";
// import { View,Modal,Text,Button } from "react-native";

// export default function App(){
//   const [isModelVisible,setIsModelVisible]=useState(false);
//   return (
//    <View style={{flex:1,padding:60,backgroundColor:"lightgreen"}}>
//  <Button 
//  title="Press" 
//  onPress={()=>setIsModelVisible(true)}
//   color="midnightblue"/>
//   <Modal
//    visible={isModelVisible}
//    onRequestClose={()=>setIsModelVisible(false)}
//    animationType="slide"
//    presentationStyle="pagesheet"
//    >
//     <View style={{flex:1,padding:60,backgroundColor:"lightblue"}}>
//     <Text>Modal content</Text>
//     <Button
//      title="Close" 
//      color="midnightblue"
//      onPress={()=>setIsModelVisible(false)}/>
//     </View>
//   </Modal>
//    </View>
//   )
// }



// import { View, StatusBar } from "react-native";
// import Greet from "./components/Greet";
// export default function App() {
//   return (
//     <View style={{ flex: 1 ,backgroundColor:"plum"}}>
//       <StatusBar
//         backgroundColor="lightgreen"
//         barStyle="default"
//         translucent={false}
//         // hidden
//       />
//       <Greet name="dhruva"/>
//     </View>
//   );
// }



// import { View, Text, StyleSheet } from "react-native";

// export default function App() {
//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>
//         stylesheet api
//       </Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: "lightblue", padding: 60,justifyContent:"center",alignItems:"center" },
//   title: { color: "white", fontSize: 40 }
// });


// import { View,Text,StyleSheet } from "react-native";

// export default function App(){
//   return(
//     <View style={styles.container}>
//       <View style={[styles.box,styles.greenBox]}></View>
//       <View style={[styles.box,styles.bluebox]}></View>
//     </View>
//   )
// }


// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: "lightblue", padding: 60,justifyContent:"center",alignItems:"center" },
//   title: { color: "white", fontSize: 40 },
//   box:{width:200,height:200,padding:10,margin:5},
//   greenBox:{backgroundColor:"green"},
//   bluebox:{backgroundColor:"blue"},
// });





// import React, { useEffect, useState } from 'react';
// import { View, Text,StyleSheet,Dimensions ,useWindowDimensions} from 'react-native';
// import Box from './components/Box';
// export default function App() {
  // const [dimentions,setdimentions]=useState({
  //   window:Dimensions.get("window")
  // })
  // useEffect(()=>{
  //   const subscription=Dimensions.addEventListener("change",({window})=>{
  //     setdimentions({window})
  //   });
  //   return ()=>subscription?.remove();
  // });
  // const {window}=dimentions;
  // const windowWidth=window.width;
  // const windowheight=window.height;

//   const windowWidth=useWindowDimensions().width;
//   const windowheight=useWindowDimensions().height;
//   return (
//     <View style={styles.container}>
//       <View style={[styles.box,
// {        width:windowWidth > 500 ? "70%" : "90%",
//          height: windowheight > 600 ?  "60%" : "90%",
//       }]}>
//         <Text style={{fontSize:windowWidth>500?50:24}}>Welcome</Text>
//       </View>
//     </View>
//   );
// }
// const windowWidth=Dimensions.get("window").width;
// const windowheight=Dimensions.get("window").height;
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor:"plum",
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   box:{
//   // width:windowWidth > 500 ? "70%" : "90%",
//   // height: windowheight > 600 ?  "60%" : "90%",
//   alignItems:"center",
//   justifyContent:"center",
//   backgroundColor:"lightblue"
//   },
//   // text:{
//   //   fontSize:windowWidth>500?50:24,
//   // }
// });

import { View,Text ,StyleSheet,SafeAreaView,Platform} from "react-native"
import CustomButton from "./components/CustomButton/CustomButton"
export default function App(){
  return (
    <SafeAreaView style={styles.safeContainer}>
    <View style={styles.container}>
    <View style={styles.box}>
      <Text style={styles.text}>
      Welcome
      </Text>
      <CustomButton title="press me" onPress={()=>alert("Pressed")} />
    </View>
    </View>
    </SafeAreaView>
  )
}

const styles=StyleSheet.create({
  safeContainer:{
 flex:1,
 backgroundColor:"plum",
 padding:60
  },
  container:{
    flex:1,
    backgroundColor:"lightyellow",
    paddingTop:Platform.OS ==="android"?25:0,
  },
  box:{
    padding:20,
  },
  text:{
    ...Platform.select({
      ios:{
     color:"blue",
     fontSize:20
      },
      android:{
     color:"red",
     fontSize:50
      }
    }),
    fontSize:24,
    fontWeight:"bold",
    textAlign:"center"
  }
})