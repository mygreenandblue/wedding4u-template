export interface BankInfo {
  bankId: string; // Bin code for VietQR (e.g., '970436') or Bank ShortName 'VCB'
  accountNo: string;
  accountName: string;
  bankName: string;
  template?: string; // e.g., 'compact2'
}

export interface Person {
  name: string;
  image: string;
  father: string;
  mother: string;
}

export interface EventDetails {
  date: string; // ISO format YYYY-MM-DD
  time: string;
  lunarDate: string;
  location: string;
  address: string;
  mapLink: string;
  bankInfo: BankInfo;
}

export interface StoryEvent {
  date: string;
  title: string;
  description: string;
  image: string;
}

export interface TimelineItem {
  time: string;
  title: string;
  icon?: string; // We will map string to icon component in UI
}

export interface WeddingData {
  invitationType: 'groom' | 'bride'; // Determined by backend
  groom: Person;
  bride: Person;
  groomEvent: EventDetails;
  brideEvent: EventDetails;
  loveStory: StoryEvent[];
  weddingSchedule: TimelineItem[]; // New field for Timeline
  gallery: string[];
  musicUrl: string;
}