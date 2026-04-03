import React,{useState,useRef}from"react";
import{View,Text,TextInput,TouchableOpacity,StyleSheet,ScrollView,Alert,Animated}from"react-native";

export default function MediaScreen(){

const[modo,setModo]=useState<2|4>(4);
const[mediaMinima,setMediaMinima]=useState("7");
const[notas,setNotas]=useState(["","","",""]);
const[media,setMedia]=useState<number|null>(null);
const[status,setStatus]=useState("");
const fadeAnim=useRef(new Animated.Value(0)).current;

function atualizarNota(index:number,valor:string){
const novasNotas=[...notas];
novasNotas[index]=valor;
setNotas(novasNotas);
}

function converterNumero(valor:string){
return parseFloat(valor.trim().replace(",","."));
}

function corNota(valor:string){

const numero=converterNumero(valor);

if(isNaN(numero))return"#2c3a5a";

if(numero>=7)return"#22c55e";
if(numero>=5)return"#f59e0b";

return"#ef4444";
}

function calcularMedia(){

const minimo=converterNumero(mediaMinima);

if(isNaN(minimo)){
Alert.alert("Informe uma média mínima válida");
return;
}

if(minimo<0||minimo>10){
Alert.alert("A média mínima deve estar entre 0 e 10");
return;
}

let soma=0;

for(let i=0;i<modo;i++){

const valor=notas[i];

if(valor===""){
Alert.alert("Preencha todas as notas");
return;
}

const numero=converterNumero(valor);

if(isNaN(numero)){
Alert.alert("Digite apenas números válidos");
return;
}

soma+=numero;
}

const resultadoReal=soma/modo;


const resultadoFinal=parseFloat(resultadoReal.toFixed(1));

setMedia(resultadoFinal);


if(resultadoFinal>=minimo)setStatus("APROVADO");
else if(resultadoFinal>=minimo-2)setStatus("RECUPERAÇÃO");
else setStatus("REPROVADO");

fadeAnim.setValue(0);

Animated.timing(fadeAnim,{
toValue:1,
duration:500,
useNativeDriver:true
}).start();

}

return(
<ScrollView contentContainerStyle={styles.container}>

<Text style={styles.titulo}>Calculadora de Média Escolar</Text>

<Text style={styles.label}>Média mínima para aprovação</Text>

<TextInput
value={mediaMinima}
onChangeText={setMediaMinima}
keyboardType="numeric"
style={styles.inputMedia}
/>

<View style={styles.selectorContainer}>

<TouchableOpacity
onPress={()=>setModo(2)}
style={[styles.selectorBtn,modo===2&&styles.selectorAtivo]}>
<Text style={[styles.selectorTexto,modo===2&&styles.selectorTextoAtivo]}>
Média por Unidade
</Text>
</TouchableOpacity>

<TouchableOpacity
onPress={()=>setModo(4)}
style={[styles.selectorBtn,modo===4&&styles.selectorAtivo]}>
<Text style={[styles.selectorTexto,modo===4&&styles.selectorTextoAtivo]}>
Média Completa
</Text>
</TouchableOpacity>

</View>

<View style={styles.card}>

{Array.from({length:modo}).map((_,index)=>(
<TextInput
key={index}
placeholder={`Nota ${index+1}`}
keyboardType="numeric"
value={notas[index]}
onChangeText={text=>atualizarNota(index,text)}
style={[styles.input,{color:corNota(notas[index])}]}
/>
))}

</View>

<TouchableOpacity
onPress={calcularMedia}
style={styles.botaoCalcular}>
<Text style={styles.textoCalcular}>Calcular Média</Text>
</TouchableOpacity>

{media!==null&&(
<Animated.View
style={[
styles.resultadoCard,
{opacity:fadeAnim},
status==="APROVADO"?styles.aprovadoCard:
status==="RECUPERAÇÃO"?styles.recuperacaoCard:
styles.reprovadoCard
]}>

<Text style={styles.mediaLabel}>RESULTADO FINAL</Text>

<Text
style={[
styles.mediaNumero,
status==="APROVADO"?styles.aprovadoTexto:
status==="RECUPERAÇÃO"?styles.recuperacaoTexto:
styles.reprovadoTexto
]}>
{media.toFixed(1)}
</Text>

<Text
style={[
styles.statusTexto,
status==="APROVADO"?styles.aprovadoTexto:
status==="RECUPERAÇÃO"?styles.recuperacaoTexto:
styles.reprovadoTexto
]}>
{status}
</Text>

{modo===4&&(
<View style={styles.progressBar}>
<View
style={[
styles.progress,
{
width:`${media*10}%`,
backgroundColor:
status==="APROVADO"?"#22c55e":
status==="RECUPERAÇÃO"?"#f59e0b":
"#ef4444"
}
]}
/>
</View>
)}

</Animated.View>
)}

</ScrollView>
);
}

const styles=StyleSheet.create({

container:{flexGrow:1,padding:24,backgroundColor:"#eef1f7"},

titulo:{fontSize:22,fontWeight:"700",marginBottom:10,color:"#2c3a5a"},

label:{fontSize:14,fontWeight:"600",marginBottom:5,color:"#374151"},

inputMedia:{height:45,fontSize:18,backgroundColor:"#fff",borderRadius:12,paddingHorizontal:12,marginBottom:15},

selectorContainer:{flexDirection:"row",marginBottom:20,gap:10},

selectorBtn:{flex:1,padding:14,backgroundColor:"#e5e7eb",alignItems:"center",borderRadius:12},

selectorAtivo:{backgroundColor:"#3b82f6"},

selectorTexto:{fontWeight:"600",color:"#374151"},

selectorTextoAtivo:{color:"#fff"},

card:{backgroundColor:"#fff",borderRadius:25,padding:20,marginBottom:20,elevation:4},

input:{height:50,fontSize:18,backgroundColor:"#f4f6fb",borderRadius:12,paddingHorizontal:12,marginBottom:12},

botaoCalcular:{backgroundColor:"#3b82f6",padding:20,borderRadius:18,alignItems:"center"},

textoCalcular:{color:"#fff",fontSize:16,fontWeight:"700"},

resultadoCard:{marginTop:20,borderRadius:20,padding:20},

mediaLabel:{fontSize:12,color:"#8893aa",marginBottom:10},

mediaNumero:{fontSize:48,fontWeight:"800"},

statusTexto:{fontSize:18,fontWeight:"700",marginTop:5},

progressBar:{height:8,backgroundColor:"#e5e7eb",borderRadius:10,marginTop:12},

progress:{height:8,borderRadius:10},

aprovadoCard:{backgroundColor:"#e7f9ef"},

recuperacaoCard:{backgroundColor:"#fff4e5"},

reprovadoCard:{backgroundColor:"#ffeaea"},

aprovadoTexto:{color:"#22c55e"},

recuperacaoTexto:{color:"#f59e0b"},

reprovadoTexto:{color:"#ef4444"}

});