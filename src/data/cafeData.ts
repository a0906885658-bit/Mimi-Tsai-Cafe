import cafeEmblemLogo from '../assets/images/cafe_emblem_logo_1796809064773.jpg';
import cafeHeroCats from '../assets/images/cafe_hero_cats_1796809065494.jpg';
import catBlackPortrait from '../assets/images/cat_black_portrait_1796809249904.jpg';
import catCalicoPortrait from '../assets/images/cat_calico_portrait_1796809252796.jpg';
import catMimiPortrait from '../assets/images/cat_mimi_portrait_1796809066007.jpg';
import catOrangePortrait from '../assets/images/cat_orange_portrait_1796809250374.jpg';
import catRagdollPortrait from '../assets/images/cat_ragdoll_portrait_1796809250613.jpg';
import catTuxedoPortrait from '../assets/images/cat_tuxedo_portrait_1796809249980.jpg';
import menuCatTreatsToys from '../assets/images/menu_cat_treats_toys_1796809251499.jpg';
import menuDessertPlate from '../assets/images/menu_dessert_plate_1796809066929.jpg';
import menuHotLatte from '../assets/images/menu_hot_latte_1796809065875.jpg';
import menuIcedDrink from '../assets/images/menu_iced_drink_1796809066489.jpg';
import { CatProfile, CouponInfo, MenuItem, OrderRecord } from '../types';

export const TABLE_OPTIONS = [
  'A1 窗邊桌',
  'A2 窗邊桌',
  'B1 貓窩沙發',
  'B2 貓窩沙發',
  'C1 木質吧檯',
  '外帶自取',
] as const;

export const BRAND_IMAGES = {
  logo: cafeEmblemLogo,
  heroGroup: cafeHeroCats,
};

const LOCAL_PHOTOS = {
  mimi: catMimiPortrait,
  orange: catOrangePortrait,
  tuxedo: catTuxedoPortrait,
  calico: catCalicoPortrait,
  black: catBlackPortrait,
  ragdoll: catRagdollPortrait,
  hotLatte: menuHotLatte,
  icedDrink: menuIcedDrink,
  dessertPlate: menuDessertPlate,
  catTreats: menuCatTreatsToys,
};

export const MENU_CATEGORIES: { id: 'hot' | 'cold' | 'dessert' | 'cats'; label: string; title: string }[] = [
  { id: 'hot', label: '熱飲', title: '精選熱飲' },
  { id: 'cold', label: '冷飲', title: '沁涼冷飲' },
  { id: 'dessert', label: '甜點', title: '手作甜點' },
  { id: 'cats', label: '貓咪互動', title: '貓咪互動零食與玩具' },
];

export const MENU_CATALOG: MenuItem[] = [
  {
    id: 'vanilla-latte',
    name: '睡喵香草拿鐵',
    price: 160,
    category: 'hot',
    categoryLabel: '熱飲精選',
    shortDesc: '天然香草莢搭配綿密奶泡與中焙濃縮。',
    fullDesc: '天然馬達加斯加香草莢搭配綿密奶泡與中焙濃縮。含咖啡因與乳製品。',
    img: LOCAL_PHOTOS.hotLatte,
    g1Title: '甜度選擇',
    g1Options: ['正常甜', '微糖', '無糖'],
    g2Title: '溫度選擇',
    g2Options: ['熱飲', '微溫', '去冰'],
    addons: [
      { name: '更換植物燕麥奶', price: 20 },
      { name: '加購貓咪肉泥體驗', price: 50 },
    ],
  },
  {
    id: 'cocoa-cat',
    name: '熱可可喵拿鐵',
    price: 150,
    category: 'hot',
    categoryLabel: '熱飲精選',
    shortDesc: '70% 法式濃醇可可，附立體貓咪拉花。',
    fullDesc: '70% 法式濃醇可可搭配立體貓咪拉花，溫潤香甜無負擔。',
    img: LOCAL_PHOTOS.hotLatte,
    g1Title: '可可甜度',
    g1Options: ['標準濃醇', '微甜', '大人苦甜'],
    g2Title: '溫度選擇',
    g2Options: ['熱飲', '微溫', '去冰'],
    addons: [
      { name: '更換植物燕麥奶', price: 20 },
      { name: '加購烤棉花糖', price: 20 },
    ],
  },
  {
    id: 'matcha-latte',
    name: '貓掌抹茶歐蕾',
    price: 160,
    category: 'hot',
    categoryLabel: '熱飲精選',
    shortDesc: '京都宇治抹茶粉手刷現打，茶韻甘醇。',
    fullDesc: '京都宇治抹茶粉手刷現打，融入醇厚鮮乳，茶韻甘醇。',
    img: LOCAL_PHOTOS.hotLatte,
    g1Title: '甜度選擇',
    g1Options: ['正常甜', '微糖', '無糖純茶'],
    g2Title: '溫度選擇',
    g2Options: ['熱飲', '微溫', '去冰'],
    addons: [
      { name: '更換植物燕麥奶', price: 20 },
      { name: '升級雙倍濃抹茶', price: 25 },
    ],
  },
  {
    id: 'brown-sugar-latte',
    name: '小黑貓糖拿鐵',
    price: 150,
    category: 'hot',
    categoryLabel: '熱飲精選',
    shortDesc: '沖繩黑糖慢熬炙燒奶霜，香甜不膩口。',
    fullDesc: '沖繩黑糖慢熬炙燒奶霜，焦香濃郁不膩口。',
    img: LOCAL_PHOTOS.hotLatte,
    g1Title: '黑糖甜度',
    g1Options: ['正常黑糖', '減糖', '炙燒脆糖'],
    g2Title: '溫度選擇',
    g2Options: ['熱飲', '微溫', '少冰'],
    addons: [
      { name: '更換植物燕麥奶', price: 20 },
      { name: '加購黑糖珍珠', price: 15 },
    ],
  },
  {
    id: 'honey-tea',
    name: '咪曬陽蜂蜜茶',
    price: 130,
    category: 'hot',
    categoryLabel: '熱飲精選',
    shortDesc: '無咖啡因花果基底，搭配台灣龍眼蜜與鮮檸。',
    fullDesc: '無咖啡因花果基底，搭配台灣龍眼蜜與新鮮檸檬片。',
    img: LOCAL_PHOTOS.hotLatte,
    g1Title: '蜂蜜甜度',
    g1Options: ['正常蜜', '微蜜', '無糖花果'],
    g2Title: '溫度選擇',
    g2Options: ['熱飲', '微溫', '去冰'],
    addons: [
      { name: '加購新鮮檸檬片', price: 10 },
      { name: '加購貓咪肉泥體驗', price: 50 },
    ],
  },
  {
    id: 'caramel-latte',
    name: '焦糖貓爪拿鐵',
    price: 160,
    category: 'hot',
    categoryLabel: '熱飲精選',
    shortDesc: '海鹽焦糖醬融入濃縮，附貓爪拉花。',
    fullDesc: '海鹽焦糖醬融入雙份濃縮與綿密奶泡，表面點綴可愛貓爪拉花。',
    img: LOCAL_PHOTOS.hotLatte,
    g1Title: '焦糖甜度',
    g1Options: ['正常甜', '微糖', '海鹽減甜'],
    g2Title: '溫度選擇',
    g2Options: ['熱飲', '微溫', '少冰'],
    addons: [
      { name: '更換植物燕麥奶', price: 20 },
      { name: '加購一份濃縮', price: 25 },
    ],
  },
  {
    id: 'iced-americano',
    name: '黑貓騎士',
    price: 130,
    category: 'cold',
    categoryLabel: '沁涼冷飲',
    shortDesc: '衣索比亞單品冰美式，帶清爽柑橘尾韻。',
    fullDesc: '衣索比亞單品冰美式，帶清爽柑橘與莓果尾韻。',
    img: LOCAL_PHOTOS.icedDrink,
    g1Title: '焙度與濃度',
    g1Options: ['標準中焙', '加濃雙份', '清爽水洗'],
    g2Title: '冰塊選擇',
    g2Options: ['正常冰', '少冰', '去冰'],
    addons: [
      { name: '加購新鮮檸檬片', price: 10 },
      { name: '加購貓咪肉泥體驗', price: 50 },
    ],
  },
  {
    id: 'boba-milk-tea',
    name: '小貓踩奶奶茶',
    price: 150,
    category: 'cold',
    categoryLabel: '沁涼冷飲',
    shortDesc: '阿薩姆鮮奶茶加入每日現煮黑糖珍珠。',
    fullDesc: '阿薩姆鮮奶茶加入每日現煮黑糖珍珠，Q 彈有嚼勁。',
    img: LOCAL_PHOTOS.icedDrink,
    g1Title: '甜度選擇',
    g1Options: ['正常甜', '半糖', '微糖'],
    g2Title: '冰塊選擇',
    g2Options: ['正常冰', '少冰', '去冰'],
    addons: [
      { name: '加倍黑糖珍珠', price: 15 },
      { name: '更換植物燕麥奶', price: 20 },
    ],
  },
  {
    id: 'peach-soda',
    name: '貓咪追泡泡',
    price: 140,
    category: 'cold',
    categoryLabel: '沁涼冷飲',
    shortDesc: '白桃果露與綿密氣泡水，清新爽口。',
    fullDesc: '白桃果露與綿密氣泡水，搭配微酸果肉清新爽口。',
    img: LOCAL_PHOTOS.icedDrink,
    g1Title: '甜度選擇',
    g1Options: ['正常甜', '微糖', '無糖氣泡'],
    g2Title: '冰塊選擇',
    g2Options: ['正常冰', '少冰', '去冰'],
    addons: [
      { name: '加購爽脆椰果', price: 15 },
      { name: '加購白桃果丁', price: 25 },
    ],
  },
  {
    id: 'strawberry-milk',
    name: '粉紅肉球',
    price: 150,
    category: 'cold',
    categoryLabel: '沁涼冷飲',
    shortDesc: '大湖草莓手熬果醬拌入北海道鮮乳。',
    fullDesc: '大湖草莓手熬果醬拌入北海道鮮乳，香甜柔滑。',
    img: LOCAL_PHOTOS.icedDrink,
    g1Title: '草莓甜度',
    g1Options: ['正常甜', '微糖', '雙倍果醬'],
    g2Title: '冰塊選擇',
    g2Options: ['少冰', '去冰', '常溫鮮乳'],
    addons: [
      { name: '加購黑糖珍珠', price: 15 },
      { name: '更換植物燕麥奶', price: 20 },
    ],
  },
  {
    id: 'grape-soda',
    name: '紫貓葡萄氣泡',
    price: 140,
    category: 'cold',
    categoryLabel: '沁涼冷飲',
    shortDesc: '巨峰葡萄果泥搭配沁涼氣泡水與鮮檸。',
    fullDesc: '巨峰葡萄果泥搭配沁涼氣泡水與微酸檸檬片，清爽解膩。',
    img: LOCAL_PHOTOS.icedDrink,
    g1Title: '甜度選擇',
    g1Options: ['正常甜', '微糖', '多檸檬酸'],
    g2Title: '冰塊選擇',
    g2Options: ['正常冰', '少冰', '去冰'],
    addons: [
      { name: '加購爽脆椰果', price: 15 },
      { name: '加購貓咪肉泥體驗', price: 50 },
    ],
  },
  {
    id: 'mango-smoothie',
    name: '橘貓芒果冰沙',
    price: 160,
    category: 'cold',
    categoryLabel: '沁涼冷飲',
    shortDesc: '台灣愛文芒果現打冰沙，濃郁果香滿分。',
    fullDesc: '台灣愛文芒果現打冰沙，濃郁果香就像橘貓般熱情滿分。',
    img: LOCAL_PHOTOS.icedDrink,
    g1Title: '果泥甜度',
    g1Options: ['原味鮮甜', '微酸解膩', '濃郁加厚'],
    g2Title: '冰沙口感',
    g2Options: ['標準碎冰', '綿密奶昔', '少冰多果'],
    addons: [
      { name: '加購新鮮芒果丁', price: 25 },
      { name: '加購香草冰淇淋', price: 30 },
    ],
  },
  {
    id: 'pudding',
    name: '焦糖布丁',
    price: 100,
    category: 'dessert',
    categoryLabel: '手作甜點',
    shortDesc: '日式昭和微苦焦糖，口感滑順綿密。',
    fullDesc: '日式昭和微苦焦糖，使用放牧雞蛋與香草莢，口感滑順綿密。',
    img: LOCAL_PHOTOS.dessertPlate,
    g1Title: '焦糖風味',
    g1Options: ['微苦昭和', '標準焦糖', '焦糖另附'],
    g2Title: '享用方式',
    g2Options: ['內用瓷盤', '外帶盒裝', '附冰湯匙'],
    addons: [
      { name: '加購生乳鮮奶油', price: 15 },
      { name: '加購香草冰淇淋', price: 30 },
    ],
  },
  {
    id: 'strawberry-cake',
    name: '草莓蛋糕',
    price: 160,
    category: 'dessert',
    categoryLabel: '手作甜點',
    shortDesc: '輕盈海綿蛋糕夾入新鮮草莓與生乳鮮奶油。',
    fullDesc: '輕盈海綿蛋糕夾入新鮮大湖草莓與北海道生乳鮮奶油。',
    img: LOCAL_PHOTOS.dessertPlate,
    g1Title: '鮮奶油比例',
    g1Options: ['標準比例', '少鮮奶油', '加厚果醬'],
    g2Title: '切分與包裝',
    g2Options: ['完整一份', '協助切分', '外帶盒裝'],
    addons: [
      { name: '加購香草冰淇淋', price: 30 },
      { name: '加購貓咪餅乾', price: 20 },
    ],
  },
  {
    id: 'matcha-roll',
    name: '抹茶奶霜捲',
    price: 140,
    category: 'dessert',
    categoryLabel: '手作甜點',
    shortDesc: '濃厚宇治抹茶戚風捲入清爽十勝奶霜。',
    fullDesc: '濃厚宇治抹茶戚風蛋糕捲入清爽十勝奶霜。',
    img: LOCAL_PHOTOS.dessertPlate,
    g1Title: '抹茶灑粉',
    g1Options: ['標準微苦', '雙倍濃抹', '不另灑粉'],
    g2Title: '切分與包裝',
    g2Options: ['完整一份', '協助切分', '外帶盒裝'],
    addons: [
      { name: '加購蜜紅豆泥', price: 20 },
      { name: '加購香草冰淇淋', price: 30 },
    ],
  },
  {
    id: 'tiramisu',
    name: '經典提拉米蘇',
    price: 160,
    category: 'dessert',
    categoryLabel: '手作甜點',
    shortDesc: '義式濃縮浸潤手指餅乾與馬斯卡彭起司。',
    fullDesc: '義式濃縮咖啡浸潤手指餅乾與馬斯卡彭起司，灑上無糖可可粉。',
    img: LOCAL_PHOTOS.dessertPlate,
    g1Title: '風味選擇',
    g1Options: ['經典微醺', '無酒精版', '可可加倍'],
    g2Title: '享用方式',
    g2Options: ['內用瓷盤', '協助切分', '外帶盒裝'],
    addons: [
      { name: '加購香草冰淇淋', price: 30 },
      { name: '加購貓咪肉泥體驗', price: 50 },
    ],
  },
  {
    id: 'brownie',
    name: '黑貓濃情布朗尼',
    price: 130,
    category: 'dessert',
    categoryLabel: '手作甜點',
    shortDesc: '72% 比利時苦甜巧克力烘烤，點綴烤核桃。',
    fullDesc: '72% 比利時苦甜巧克力烘烤，外酥內潤並點綴烤核桃。',
    img: LOCAL_PHOTOS.dessertPlate,
    g1Title: '烘烤溫度',
    g1Options: ['回烤溫熱', '常溫享用', '冰涼扎實'],
    g2Title: '切分與包裝',
    g2Options: ['完整一塊', '切分四小塊', '外帶盒裝'],
    addons: [
      { name: '加購香草冰淇淋', price: 30 },
      { name: '加購烤核桃碎', price: 20 },
    ],
  },
  {
    id: 'fruit-tart',
    name: '繽紛鮮果塔',
    price: 150,
    category: 'dessert',
    categoryLabel: '手作甜點',
    shortDesc: '酥脆杏仁塔皮填入香草卡士達與當季水果。',
    fullDesc: '酥脆杏仁塔皮填入香草卡士達，鋪滿當季新鮮綜合水果。',
    img: LOCAL_PHOTOS.dessertPlate,
    g1Title: '卡士達甜度',
    g1Options: ['標準香草', '微甜清爽', '多淋果膠'],
    g2Title: '切分與包裝',
    g2Options: ['完整一顆', '協助切半', '外帶盒裝'],
    addons: [
      { name: '加購香草冰淇淋', price: 30 },
      { name: '加購貓咪餅乾', price: 20 },
    ],
  },
  {
    id: 'cat-churu',
    name: '肉泥體驗條',
    price: 60,
    category: 'cats',
    categoryLabel: '貓咪互動',
    shortDesc: '鮪魚干貝無添加肉泥，店貓最愛的親密互動點心。',
    fullDesc: '鮪魚干貝無添加肉泥，店貓最愛的親密互動點心。',
    img: LOCAL_PHOTOS.catTreats,
    g1Title: '互動對象偏好',
    g1Options: ['咪咪／橘子', '花花／雪球', '店員推薦'],
    g2Title: '餵食方式',
    g2Options: ['內用親手餵', '店員陪同餵', '附小木匙'],
    addons: [
      { name: '加購肉泥 1 條', price: 50 },
      { name: '加購拍立得合照', price: 60 },
    ],
  },
  {
    id: 'cat-freeze-dried',
    name: '凍乾雞肉丁',
    price: 80,
    category: 'cats',
    categoryLabel: '貓咪互動',
    shortDesc: '100% 原肉低溫冷凍乾燥，可直接手餵或撒入碗中。',
    fullDesc: '100% 原肉低溫冷凍乾燥，可直接手餵或撒入碗中。',
    img: LOCAL_PHOTOS.catTreats,
    g1Title: '口味選擇',
    g1Options: ['原味雞胸肉', '鮮鮭魚塊', '綜合雙拼'],
    g2Title: '餵食方式',
    g2Options: ['內用木碗裝', '手餵小包裝', '外帶密封袋'],
    addons: [
      { name: '加購肉泥 1 條', price: 50 },
      { name: '加購拍立得合照', price: 60 },
    ],
  },
  {
    id: 'cat-teaser',
    name: '羽毛逗貓棒',
    price: 120,
    category: 'cats',
    categoryLabel: '貓咪互動',
    shortDesc: '天然羽毛搭配小鈴鐺，輕鬆吸引好奇的店貓撲跳玩耍。',
    fullDesc: '天然羽毛搭配小鈴鐺，輕鬆吸引好奇的店貓撲跳玩耍。',
    img: LOCAL_PHOTOS.catTreats,
    g1Title: '羽毛款式',
    g1Options: ['原木彩羽', '焦糖粉羽', '鼠尾草綠'],
    g2Title: '使用方式',
    g2Options: ['內用帶回家', '店內消毒借用', '禮盒包裝'],
    addons: [
      { name: '加購木天蓼粉', price: 20 },
      { name: '加購肉泥 1 條', price: 50 },
    ],
  },
  {
    id: 'cat-nip-fish',
    name: '木天蓼魚玩偶',
    price: 100,
    category: 'cats',
    categoryLabel: '貓咪互動',
    shortDesc: '手工縫製不織布小魚，內填貓草與木天蓼讓主子抱著踢。',
    fullDesc: '手工縫製不織布小魚，內填貓草與木天蓼讓主子抱著踢。',
    img: LOCAL_PHOTOS.catTreats,
    g1Title: '小魚顏色',
    g1Options: ['奶油黃魚', '焦糖橘魚', '芝麻灰魚'],
    g2Title: '使用方式',
    g2Options: ['內用玩後帶回', '全新外帶', '禮盒包裝'],
    addons: [
      { name: '加購木天蓼粉', price: 20 },
      { name: '加購肉泥 1 條', price: 50 },
    ],
  },
  {
    id: 'cat-nip-stick',
    name: '天然貓草棒',
    price: 70,
    category: 'cats',
    categoryLabel: '貓咪互動',
    shortDesc: '天然木天蓼枝條裹上貓草葉，幫助潔牙又舒壓。',
    fullDesc: '天然木天蓼枝條裹上貓草葉，幫助潔牙又舒壓。',
    img: LOCAL_PHOTOS.catTreats,
    g1Title: '規格選擇',
    g1Options: ['單支體驗', '兩支優惠組', '粗枝耐咬版'],
    g2Title: '使用方式',
    g2Options: ['內用親手遞給貓', '全新外帶', '禮盒包裝'],
    addons: [
      { name: '加購木天蓼粉', price: 20 },
      { name: '加購肉泥 1 條', price: 50 },
    ],
  },
];

export const CAT_PROFILES: CatProfile[] = [
  {
    id: 'mimi',
    name: '咪咪',
    breed: '虎斑貓',
    role: '首席店長',
    dutyDaysLabel: '每日值班',
    story: '雨夜在咖啡廳門口躲雨的小浪貓，因為總愛趴在店長皮椅上監督烘豆而成為鎮店之寶，個性好奇又愛探索。',
    img: LOCAL_PHOTOS.mimi,
  },
  {
    id: 'orange',
    name: '橘子',
    breed: '橘貓',
    role: '療癒陪伴',
    dutyDaysLabel: '二四六日',
    story: '由中途之家接手的小吃貨，剛來時只有巴掌大，現在最喜歡在客人喝咖啡時主動跳上膝蓋撒嬌討摸。',
    img: LOCAL_PHOTOS.orange,
  },
  {
    id: 'tuxedo',
    name: '歐蕾',
    breed: '黑白賓士貓',
    role: '巡邏長',
    dutyDaysLabel: '一三五六',
    story: '從公園救援回來的優雅紳士，穿著天生的黑西裝與白襪子，每天定時巡視店內每個角落確保秩序。',
    img: LOCAL_PHOTOS.tuxedo,
  },
  {
    id: 'calico',
    name: '花花',
    breed: '三花貓',
    role: '外場小幫手',
    dutyDaysLabel: '二三五日',
    story: '前主人在搬家時委託收編的溫柔女孩，最愛在靠窗陽光處打盹，偶爾會安靜地陪在獨自前來的客人身旁。',
    img: LOCAL_PHOTOS.calico,
  },
  {
    id: 'black',
    name: '墨墨',
    breed: '黑貓',
    role: '環境管理員',
    dutyDaysLabel: '一四六日',
    story: '在山區工地被救出的膽小黑貓，雖然一開始有點慢熱，但熟了之後會默默用頭輕蹭你的手心。',
    img: LOCAL_PHOTOS.black,
  },
  {
    id: 'ragdoll',
    name: '雪球',
    breed: '布偶貓',
    role: '接待小天使',
    dutyDaysLabel: '三五六日',
    story: '有著蓬鬆長毛與藍眼睛的溫柔小可愛，最喜歡聽見門鈴聲就跑來迎接客人，是個超配合拍照的小模特。',
    img: LOCAL_PHOTOS.ragdoll,
  },
];

const WEEKDAY_LABELS = ['週日', '週一', '週二', '週三', '週四', '週五', '週六'] as const;

const DUTY_WEEKDAYS_BY_CAT: Record<string, number[]> = {
  mimi: [0, 1, 2, 3, 4, 5, 6], // 每日值班
  orange: [0, 2, 4, 6], // 二四六日
  tuxedo: [1, 3, 5, 6], // 一三五六
  calico: [0, 2, 3, 5], // 二三五日
  black: [0, 1, 4, 6], // 一四六日
  ragdoll: [0, 3, 5, 6], // 三五六日
};

function formatDateKey(date: Date): string {
  const mo = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${mo}/${dd}`;
}

function buildBookingSchedule(baseDate = new Date()) {
  const dates: { key: string; label: string }[] = [];
  const roster: Record<string, string[]> = {};

  for (let offset = 0; offset < 3; offset++) {
    const d = new Date(
      baseDate.getFullYear(),
      baseDate.getMonth(),
      baseDate.getDate() + offset,
    );
    const key = formatDateKey(d);
    const prefix = offset === 0 ? '今天' : offset === 1 ? '明天' : WEEKDAY_LABELS[d.getDay()];
    dates.push({ key, label: `${prefix} ${key}` });
    roster[key] = CAT_PROFILES.filter((cat) =>
      DUTY_WEEKDAYS_BY_CAT[cat.id]?.includes(d.getDay()),
    ).map((cat) => cat.id);
  }

  return { dates, roster };
}

const BOOKING_SCHEDULE = buildBookingSchedule();

export const ROSTER_BY_DATE: Record<string, string[]> = BOOKING_SCHEDULE.roster;

export const BOOKING_DATES: { key: string; label: string }[] = BOOKING_SCHEDULE.dates;

export const BOOKING_SLOTS = ['11:30', '14:00', '16:30', '18:30'];

export const BOOKING_ZONES = ['窗邊貓窩區', '陽光沙發區', '木質吧檯區'];

export const COUPONS: Record<'churu' | 'discount', CouponInfo> = {
  churu: {
    key: 'churu',
    title: '免費貓咪肉泥體驗券',
    summarySub: '限內用出示 · 由店員提供肉泥',
    redeemSub: '請於內用座位出示此畫面給店員，即可領取肉泥一份與店貓近距離互動。',
    code: 'MIMI-CHURU-0821',
    img: LOCAL_PHOTOS.catTreats,
    rule1: '・每筆內用限兌換一次，請依店員引導餵食。',
    rule2: '・有效期限至 2026/12/31，核銷後即完成使用。',
  },
  discount: {
    key: 'discount',
    title: '平日飲品 88 折優惠券',
    summarySub: '12/31 到期 · 週一至週五適用',
    redeemSub: '週一至週五內用或外帶飲品結帳時出示此券，即可享單杯 88 折優惠。',
    code: 'MIMI-WEEKDAY-88',
    img: LOCAL_PHOTOS.hotLatte,
    rule1: '・適用於週一至週五全品項飲品，甜點與加購除外。',
    rule2: '・有效期限至 2026/12/31，核銷後即完成使用。',
  },
};

export const INITIAL_ORDER_HISTORY: OrderRecord[] = [
  {
    id: 'hist-1',
    pickupCode: '#A05',
    table: 'A1 窗邊桌',
    diningMode: 'dine',
    items: [
      {
        uid: 'seed-1',
        itemId: 'vanilla-latte',
        name: '睡喵香草拿鐵',
        unitBasePrice: 160,
        qty: 1,
        option1: '微糖',
        option2: '熱飲',
        selectedAddons: [],
      },
      {
        uid: 'seed-2',
        itemId: 'pudding',
        name: '焦糖布丁',
        unitBasePrice: 100,
        qty: 1,
        option1: '微苦昭和',
        option2: '內用瓷盤',
        selectedAddons: [],
      },
    ],
    subtotal: 260,
    discountLabel: '未使用優惠券',
    discountAmount: 0,
    finalTotal: 260,
    paymentMethod: 'linepay',
    note: '',
    createdAtLabel: '16:18',
    dateLabel: '12/05',
    completed: true,
  },
  {
    id: 'hist-2',
    pickupCode: '#T12',
    table: '外帶自取',
    diningMode: 'takeout',
    items: [
      {
        uid: 'seed-3',
        itemId: 'cocoa-cat',
        name: '熱可可喵拿鐵',
        unitBasePrice: 150,
        qty: 1,
        option1: '標準濃醇',
        option2: '熱飲',
        selectedAddons: [],
      },
    ],
    subtotal: 150,
    discountLabel: '未使用優惠券',
    discountAmount: 0,
    finalTotal: 150,
    paymentMethod: 'applepay',
    note: '',
    createdAtLabel: '14:05',
    dateLabel: '11/28',
    completed: true,
  },
];
