import { Link } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { categories, Dish, Duck } from '@/components/FoodArt';

export default function HomeScreen() {
  const [open, setOpen] = useState(false);
  return (
    <SafeAreaView style={{flex:1, backgroundColor:'#FFFCF3'}}>
      <ScrollView contentContainerStyle={s.page}>
        <View style={s.row}>
          <Text style={[s.title,{fontSize:29}]}>Chaecipe</Text>
          <Pressable accessibilityRole="button" accessibilityLabel="전체 메뉴"
            accessibilityState={{expanded:open}} onPress={()=>setOpen(!open)} style={s.menu}>
            <Text style={s.title}>{open ? '×' : '☰'}</Text>
          </Pressable>
        </View>
        {open && <View style={s.links}>
          <Link style={s.link} href="/recipes">전체 레시피</Link>
          <Link style={s.link} href="/history">요리 기록</Link>
          <Link style={s.link} href="/settings">설정</Link>
        </View>}
        <View style={[s.row,s.banner]}>
          <View style={{flex:1,gap:10}}>
            <Text style={s.title}>오늘의 추천 메뉴</Text>
            <Text style={s.body}>레시피를 저장하면 여기서 오늘 먹을 메뉴를 추천해 드려요.</Text>
          </View>
          <Duck />
        </View>
        <Text style={s.title}>음식별로 보기</Text>
        <View style={s.grid}>
          {categories.map(name => (
            <Link key={name} href={{pathname:'/recipes',params:{category:name}}} asChild>
              <Pressable style={({pressed})=>[s.tile,pressed && {backgroundColor:'#FFE499'}]}>
                <Dish name={name}/>
                <Text style={s.label}>{name}</Text>
              </Pressable>
            </Link>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  page:{width:'100%',maxWidth:600,alignSelf:'center',padding:20,gap:18},
  row:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:10},
  title:{fontSize:20,fontWeight:'800',color:'#42352D'},
  menu:{width:44,height:44,justifyContent:'center',alignItems:'center'},
  links:{backgroundColor:'white',borderRadius:18,paddingHorizontal:16},
  link:{paddingVertical:14,fontSize:16,color:'#42352D'},
  banner:{backgroundColor:'#FFEDAC',padding:20,borderRadius:26,marginBottom:10},
  body:{color:'#65492B',lineHeight:21,fontSize:14},
  grid:{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between',rowGap:14},
  tile:{width:'31%',backgroundColor:'#F9EEDC',alignItems:'center',paddingVertical:16,gap:6,borderRadius:22},
  label:{fontSize:16,fontWeight:'600',color:'#42352D'},
});
