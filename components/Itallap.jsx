import { StatusBar } from 'expo-status-bar';
import {useState,useMemo} from 'react'
import { View,Text,StyleSheet,FlatList,Image, Button } from 'react-native';
import { SafeAreaView,SafeAreaProvider } from 'react-native-safe-area-context';
import { ImageBackground, SectionList } from 'react-native-web';


const SECTIONS = [
    {
    title: '🍺Sörök🍺',
    data: [
      { id: 'B1', name: 'Soproni Lager (világos)', price: 1200 },
      { id: 'B2', name: 'Dreher Gold (világos)', price: 1300 },
      { id: 'B3', name: 'Borsodi (világos)', price: 1100 },
      { id: 'B4', name: 'Heineken (világos)', price: 1300 },
      { id: 'B5', name: 'Pilsner Urquell', price: 1500 },
      { id: 'B6', name: 'Kronenbourg 1664 Blanc', price: 1400 },
      { id: 'B7', name: 'Estrella Damm', price: 1300 },
      { id: 'B8', name: 'Guinness Draught', price: 1800 },
      { id: 'B9', name: 'Miller', price: 700 },
      { id: 'B10', name: 'Asahi Super Dry Japán Sör', price: 800 },
      { id: 'B11', name: 'Peroni Nastro Azzurro', price: 600 },
      { id: 'B12', name: 'Budweiser', price: 800 },
      { id: 'B13', name: 'Pannonhalmi Főapátság Blonde ', price: 1000 },
      { id: 'B14', name: 'Barista Chocolate Quad', price: 1800 },
      { id: 'B15', name: 'Pannonhalmi Főapátság Meggy Ale', price: 1300 },
    ],
  },
  {
    title: '🍹Koktélok🍸',
    data: [
      { id: 'C1', name: 'Mojito', price: 1990 },
      { id: 'C2', name: 'Margarita', price: 2190 },
      { id: 'C3', name: 'Aperol Spritz', price: 2090 },
      { id: 'C4', name: 'Cosmopolitan', price: 1990 },
      { id: 'C5', name: 'Daiquiri', price: 1990 },
      { id: 'C6', name: 'Sex on the Beach', price: 2290 },
      { id: 'C7', name: 'Cuba Libre', price: 1990 },
      { id: 'C8', name: 'Piña Colada', price: 2190 },
      { id: 'C9', name: 'Tequila Sunrise', price: 2090 },
      { id: 'C10', name: 'Espresso Martini', price: 2490 },
      { id: 'C11', name: 'Negroni', price: 2490 },
      { id: 'C12', name: 'Long Island Iced Tea', price: 2690 },
    ],
  },
  {
    title: '🍷Borok és pezsgők (0,75 l)🍾',
    data: [
      { id: 'W1', name: 'Sauska Cuvée 7 Villány 2020', price: 9900 },
      { id: 'W2', name: 'Bock Cabernet Sauvignon 2022', price: 3200 },
      { id: 'W3', name: 'Vylyan Macska Portugieser 2024', price: 1550 },
      { id: 'W4', name: 'Juhász Testvérek Egri Bikavér 2023', price: 1500 },
      { id: 'W5', name: 'Haraszthy Sauvignon Blanc 2024', price: 3390 },
      { id: 'W6', name: 'Nyakas Irsai Olivér 2024', price: 1900 },
      { id: 'W7', name: 'Szeremley Badacsonyi Rizling 2022', price: 2490 },
      { id: 'W8', name: 'Pátzay Chardonnay 2023', price: 10900 },
      { id: 'W9', name: 'Takler Rosé Cuvée', price: 5300 },
      { id: 'W10', name: 'Frittmann Néro Rosé', price: 5490 },
      { id: 'W11', name: 'Figuiére Rosé Méditerranée 2024', price: 11000 },
      { id: 'W12', name: 'Demeter Zoltán Rosé', price: 6500 },
      { id: 'W13', name: 'Törley Gála Sec', price: 1900 },
      { id: 'W14', name: 'Törley Exellence Chardonnay', price: 2490 },
      { id: 'W15', name: 'Törley Tokaji Brut', price: 2990 },
      { id: 'W16', name: 'Asti Martini', price: 3500 },
      { id: 'W17', name: 'Martini Brut pezsgő', price: 3990 },
      { id: 'W18', name: 'Moët & Chandon Imperial Brut', price: 19000 },
      { id: 'W19', name: 'Dom Pérignon 2009', price: 74500 },
      { id: 'W20', name: 'Dom Perignon Rosé', price: 194500 },
    ],
    }
]

const formatHuf = (value) => `${value.toLocaleString('hu-HU')} Ft`

const Itallap = () => {
    
    return(
        <SafeAreaProvider>
            <SafeAreaView style={styles.safe}>
                <StatusBar barStyle="light-content" />
                <ImageBackground
                    source={require('../images/noirandgold.png')}
                    style={{flex:1, backgroundColor: '#0B0B0E'}}
                    reziseMode="contain">
                    <View style={styles.overlay} />
                    <SectionList
                        sections={SECTIONS}
                        keyExtractor={(item)=>item.id}
                        stickySectionHeadersEnabled={true}
                        contentContainerStyle={styles.listContent}
                        showsVerticalScrollIndicator={false}
                        renderItem={({item}) => (
                            <View style={styles.row}>
                                <Text style={styles.itemName} numberOfLines={1}>
                                    {item.name}
                                </Text>
                                <Text style={styles.itemPrice}>{formatHuf(item.price)}</Text>
                            </View>
                        )}
                        renderSectionHeader={({ section }) => (
                            <View style={styles.sectionHeader}>
                                <Text style={styles.sectionTitle}>{section.title}</Text>
                            </View>
                        )}

                        ItemSeparatorComponent={() => <View style={styles.separator} />}

                        ListHeaderComponent={() => (
                            <View style={styles.header}>
                                <Text style={styles.brand}>NOIR & GOLD</Text>
                                <Text style={styles.subTitle}>Luxury Bar  Itallap</Text>
                                <View style={styles.headerDivider} />
                            </View>
                        )}

                        ListFooterComponent={() => (
                            <View>
                                <View style={styles.footer}>
                                    <View style={styles.footerDivider} />
                                    <Text style={styles.footerText}>
                                        Az árak forintban értendől. Jó szórakozást! ✨
                                    </Text>
                                </View>

                                <View style={styles.quoteContainer}>
                                    <View style={styles.quoteDivider}>
                                        <Text style={styles.quoteText}>
                                            A közös pillanatok egy jó ital emeli, a mértékletesség
                                            pedig megőrzi őket.
                                        </Text>
                                    </View>
                                </View>
                            </View>
                        )}

                    >

                    </SectionList>
                </ImageBackground>


            </SafeAreaView>
        </SafeAreaProvider>
    )
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#0B0B0E',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.70)',
  },

  listContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 28,
  },

  header: {
    paddingTop: 6,
    paddingBottom: 14,
    alignItems: 'center',
  },
  brand: {
    color: '#D4AF37',
    fontSize: 28,
    letterSpacing: 3,
    fontWeight: '800',
  },
  subTitle: {
    color: 'rgba(245,245,245,0.85)',
    marginTop: 6,
    fontSize: 14,
    letterSpacing: 1,
  },
  headerDivider: {
    marginTop: 12,
    height: 1,
    alignSelf: 'stretch',
    backgroundColor: 'rgba(212,175,55,0.35)',
  },

  sectionHeader: {
    marginTop: 14,
    marginBottom: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 14,
    backgroundColor: 'rgba(11,11,14,0.85)',
    borderWidth: 1,
    borderColor: 'rgba(212,175,55,0.35)',
  },
  sectionTitle: {
    color: '#D4AF37',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.8,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 14,
    backgroundColor: 'rgba(245,245,245,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(245,245,245,0.10)',
  },
  itemName: {
    flex: 1,
    color: '#F5F5F5',
    fontSize: 15,
    fontWeight: '600',
    paddingRight: 12,
  },
  itemPrice: {
    color: '#D4AF37',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  separator: {
    height: 10,
  },

  footer: {
    marginTop: 18,
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingBottom: 18,
  },
  footerDivider: {
    height: 1,
    alignSelf: 'stretch',
    backgroundColor: 'rgba(212,175,55,0.25)',
    marginBottom: 12,
  },
  footerText: {
    color: 'rgba(245,245,245,0.85)',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 18,
  },
  quoteContainer: {
    marginTop: 24,
    paddingHorizontal: 20,
    paddingBottom: 24,
    alignItems: 'center',
  },
  quoteDivider: {
    width: '60%',
    height: 1,
    backgroundColor: 'rgba(212,175,55,0.35)',
    marginBottom: 14,
  },
  quoteText: {
    color: 'rgba(212,175,55,0.85)',
    fontSize: 13,
    fontStyle: 'italic',
    textAlign: 'center',
    lineHeight: 20,
    letterSpacing: 0.3,
  },
});

export default Itallap