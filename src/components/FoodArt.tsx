import { View } from 'react-native';

const ink = '#42352D';
const rice = '#FFFCF3';
const red = '#FA7650';
const leaf = '#78AE61';
const gold = '#FFCF35';

function oval(x: number, y: number, w: number, h: number, color: string, angle = 0) {
  return <View style={{position:'absolute', left:x, top:y, width:w, height:h,
    borderRadius: Math.min(w,h)/2, backgroundColor:color, transform:[{rotate:angle+'deg'}]}} />;
}

const art = {
  한식: <>{oval(9,9,40,30,rice)}{oval(6,23,46,19,'#E97754')}{oval(14,33,30,12,'#E97754')}{oval(23,13,10,4,leaf,-25)}</>,
  중식: <>{oval(28,10,29,3,ink,-24)}{oval(28,15,29,3,ink,-16)}{oval(9,17,40,17,gold)}{oval(6,23,46,19,'#61969A')}{oval(15,34,28,11,'#61969A')}{oval(14,28,30,3,rice)}</>,
  일식: <>{oval(9,20,40,20,rice)}{oval(5,12,48,17,red)}{oval(15,12,4,17,'#FFBC95',25)}{oval(27,12,4,17,'#FFBC95',25)}{oval(39,12,4,17,'#FFBC95',25)}</>,
  양식: <>{oval(9,30,40,11,'#EFA74C')}{oval(7,24,44,9,'#8F4F36')}{oval(5,20,48,7,leaf)}{oval(9,8,40,16,'#FFBE51')}{oval(20,13,4,2,rice)}{oval(32,15,4,2,rice)}</>,
  디저트: <>{oval(11,17,36,26,'#EAA366')}{oval(11,28,36,6,rice)}{oval(8,13,42,12,rice)}{oval(22,5,14,14,'#F55F58')}{oval(28,3,9,5,leaf,-25)}</>,
  기타: <>{oval(7,8,44,36,rice)}{oval(14,14,30,24,'#FFEAB8')}{oval(20,16,18,17,gold)}</>,
};

export const categories = Object.keys(art) as (keyof typeof art)[];

export function Dish({name}: {name: keyof typeof art}) {
  return <View style={{width:58,height:50}}>{art[name]}</View>;
}

export function Duck() {
  return <View style={{width:82,height:82}}>
    {oval(3,10,76,68,gold)}
    {oval(18,5,26,12,gold,28)}
    {oval(18,37,6,8,ink)}{oval(54,37,6,8,ink)}
    {oval(24,46,30,14,'#FF903B')}
    {oval(9,49,12,6,'#FFAB69')}{oval(58,49,12,6,'#FFAB69')}
  </View>;
}
