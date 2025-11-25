import { WeddingData } from './types';

// REPLACE THIS DATA WITH REAL INFO
export const WEDDING_DATA: WeddingData = {
  // SETTING: 'groom' shows Groom's event, 'bride' shows Bride's event
  invitationType: 'groom', 
  
  groom: {
    name: "Nam Vũ",
    // High quality groom portrait
    image: "https://tuart.net/wp-content/uploads/2019/10/72220473_2430030237279124_4322987116719374336_o.jpg",
    father: "Ông Nguyễn Văn A",
    mother: "Bà Trần Thị B",
  },
  bride: {
    name: "Hà Nội",
    // High quality bride portrait
    image: "https://tuart.net/wp-content/uploads/2019/10/72736340_2430030130612468_6477815197845356544_o.jpg",
    father: "Ông Lê Văn C",
    mother: "Bà Phạm Thị D",
  },
  groomEvent: {
    date: "2025-11-30",
    time: "11:00",
    lunarDate: "10 tháng 11 năm Ất Tỵ",
    location: "Tư gia Nhà Trai",
    address: "Số 123, Đường Hạnh Phúc, Quận 1, TP.HCM",
    // Link directs to Google Maps Search for the address
    mapLink: "https://www.google.com/maps/search/?api=1&query=Số+123+Đường+Hạnh+Phúc+Quận+1+TPHCM",
    bankInfo: {
      bankId: "VCB", 
      accountNo: "1234567890",
      accountName: "NAM VU",
      bankName: "Vietcombank"
    }
  },
  brideEvent: {
    date: "2025-11-30",
    time: "09:00",
    lunarDate: "10 tháng 11 năm Ất Tỵ",
    location: "Trung tâm Tiệc cưới White Palace",
    address: "108 Phạm Văn Đồng, TP. Thủ Đức",
    // Link directs to Google Maps Search for White Palace
    mapLink: "https://www.google.com/maps/search/?api=1&query=White+Palace+108+Phạm+Văn+Đồng",
    bankInfo: {
      bankId: "MB",
      accountNo: "0987654321",
      accountName: "HA NOI",
      bankName: "MB Bank"
    }
  },
  loveStory: [], // Deprecated/Unused in new layout
  weddingSchedule: [
    { time: "09:00", title: "Lễ Thành Hôn", icon: "ring" },
    { time: "11:00", title: "Khai Tiệc", icon: "cheers" },
  ],
  gallery: [
    "https://tuart.net/wp-content/uploads/2023/06/354199461_658537402758864_1453160960291262198_n.jpg",
    "https://tuart.net/wp-content/uploads/2023/06/354432963_658537296092208_5303673363126062752_n.jpg",
    "https://tuart.net/wp-content/uploads/2023/06/353405758_658537959425475_8205930407970763678_n.jpg",
    "https://tuart.net/wp-content/uploads/2023/06/353018265_658537476092190_7578051772426909249_n.jpg",
    "https://tuart.net/wp-content/uploads/2023/06/353405758_658537959425475_8205930407970763678_n.jpg",
    "https://tuart.net/wp-content/uploads/2023/06/354199461_658537402758864_1453160960291262198_n.jpg",
    "https://tuart.net/wp-content/uploads/2023/06/354432963_658537296092208_5303673363126062752_n.jpg",
    "https://tuart.net/wp-content/uploads/2023/06/353405758_658537959425475_8205930407970763678_n.jpg",
    "https://tuart.net/wp-content/uploads/2023/06/353018265_658537476092190_7578051772426909249_n.jpg"
  ],
  // Reliable Wedding Piano MP3
  musicUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
};

export const CONTACT_LINKS = {
  facebook: "https://facebook.com",
  tiktok: "https://tiktok.com",
  zalo: "https://zalo.me",
  phone: "0909000000"
};