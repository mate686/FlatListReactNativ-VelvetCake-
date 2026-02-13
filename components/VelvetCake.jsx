import {useState,useMemo} from 'react'
import { View,Text,StyleSheet,FlatList,Image, Button } from 'react-native';
import { SafeAreaView,SafeAreaProvider } from 'react-native-safe-area-context';


const ingredients ={
    cake: [
        "295 g finomliszt",
        "114 g vaj (puha)",
        "2 db tojás",
        "30 dkg cukor",
        "12 kávéskanál ételfesték (4 evőkanál málnapiros)",
        "11 g cukrozatlan kakaópor (holland)",
        "1 kávéskanál vanília kivonat (4 gramm)",
        "6 g só",
        "5 g ecet",
        "5 g szódabikarbóna",
        "2,5 dl író (246 g)",
    ],
    cream: [
        "25 dkg mascarpone (szobahőmérsékletű)",
        "10 dkg porcukor (ízlés szerint)",
        "1 csomag vaníliás cukor",
        "5 dl habtejszín",
        "2 közepes db lime",
    ],
};


const steps={
    cake:[
        "A puha vajat kevés cukorral habosra verjük, majd hozzáadjuk a tojásokat és a maradék cukrot több részletben.",
        "Hozzáadjuk az ételfestéket, a vaníliát, beleszitáljuk a kakaóport. Az írót elkeverjük a sóval, majd a masszához forgatjuk, végül a lisztet is beleforgatjuk.",
        "A szódabikarbónát felpezsegtetjük az ecetben, majd a masszába keverjük.",
        "3 darab 18 centiméter átmérőjű kerek torta forma alját sütőpapírral kibélelünk, elosztjuk benne a masszát, majd 180 fokra előmelegített sütőben megsütjük kb. 25-30 perc alatt. A sütőből kivéve egy rövid ideig a formában hagyjuk hűlni, majd kivesszük, lehúzzuk az aljáról a papírt, és rácsra téve teljesen kihűtjük.",
        "Ha kihűltek, a tetejüket egyenesre vágjuk, az így leesett piskótát összemorzsoljuk, és eltesszük a díszítéshez.",
        "Ezután megtöltjük a lapokat, egymásra helyezzük, tetejét és oldalát is bevonjuk a krémmel, a maradék morzsával tetszés szerint díszíthetjük, tálalásig hidegre tesszük. Az írónak fontos szerepe van ebben a receptben, ettől lesz a festék színe ennyire bordó."
    ],
    cream:[
        "A mascarponét kikeverjük a porcukorral, vaníliával és a lime levével.",
        "A behűtött tejszínt habbá verjük, majd hozzáadjuk a mascarponét, és együtt keményre verjük."
    ],
};

function buildIngridientList(){
    const list = []

    list.push({type:"section",title:"Pistkóta"})
    ingredients.cake.forEach((t,i)=>{
        list.push({type:"item", id:`cake-${i}`, text:t})
    })

    list.push({type:"section",title:"Krém"})
    ingredients.cake.forEach((t,i)=>{
        list.push({type:"item", id:`cream-${i}`, text:t})
    })

    return list

}

const VelvetCake = () => {
  
    const [showSteps, setShowSteps] = useState(false);
    const data = useMemo(()=>buildIngridientList(),[])
    
    const renderItem=({item})=>{
        if(item.type == 'section'){
            return <Text style={styles.sectionTitle}>{item.title}</Text>
        }
        return (
        <View style={styles.row}>
            <View style={styles.bullet} />
            <Text style={styles.rowText}>{item.text}</Text>
         
        </View>)
    } 
    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.safe}>
                <FlatList 
                    data={data}
                    keyExtractor={(item,index) => (item.type=='section' ? `section-${index}`:item.id)}
                    renderItem={renderItem}
                    contentContainerStyle={styles.listContent}
                    ListHeaderComponent={
                        <View>
                            <Text style={styles.title}>Red Velvet Cake</Text>
                            <Text style={styles.sectionTitle}>Vörösbársony-torta</Text>

                            <Image
                                style={styles.image}
                                resizeMode='content'
                                source={require("../images/red-velvet-cake.webp")}
                            />

                            <Text style={styles.h2}>Hozzávalok</Text>
                        </View>
                    }
                    ListFooterComponent={
                        <View style={styles.footer}>
                            <View style={styles.buttonWrap}>
                                <Button 
                                    title={showSteps?"Lépések elrejtése":"Lépések megjelenitése"}
                                    onPress={() => setShowSteps(!showSteps)}
                                    color="#7A1023"
                                >

                                </Button>
                            </View>

                            {showSteps&&(
                                <View style={styles.stepsBox}>
                                    <Text style={styles.h2}>Elkészitése</Text>

                                    <Text style={styles.sectionTitle}>Piskóta</Text>
                                        {steps.cake.map((s,idx)=>(
                                            <Text key={idx} style={styles.stepText}>{s}</Text>
                                        ))}
                                    <Text style={styles.sectionTitle}>Krém</Text>
                                        {steps.cream.map((s,idx)=>(
                                                <Text key={idx} style={styles.stepText}>{s}</Text>
                                        ))}
                                </View>
                            )}

                        </View>
                    }
                />
            </SafeAreaView>
        </SafeAreaProvider>
    )
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#FFF7F8",
  },
  listContent: {
    padding: 16,
    paddingBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#7A1023",
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 14,
    color: "#2B1B1E",
    opacity: 0.75,
    marginBottom: 12,
  },
  image: {
    width: "100%",
    height: 300,
    borderRadius: 16,
    marginBottom: 14,
  },
  h2: {
    fontSize: 18,
    fontWeight: "800",
    color: "#2B1B1E",
    marginBottom: 10,
  },
  sectionTitle: {
    marginTop: 10,
    marginBottom: 6,
    fontSize: 16,
    fontWeight: "800",
    color: "#7A1023",
  },
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#F7E6EA",
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  bullet: {
    width: 8,
    height: 8,
    borderRadius: 99,
    backgroundColor: "#7A1023",
    marginTop: 6,
    marginRight: 10,
  },
  rowText: {
    flex: 1,
    fontSize: 14,
    color: "#2B1B1E",
    lineHeight: 20,
  },
  footer: {
    marginTop: 14,
  },
  buttonWrap: {
    borderRadius: 14,
    overflow: "hidden",
    marginBottom: 12,
  },
  stepsBox: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 14,
  },
  stepText: {
    fontSize: 14,
    color: "#2B1B1E",
    lineHeight: 20,
    marginBottom: 6,
  },
});

export default VelvetCake
