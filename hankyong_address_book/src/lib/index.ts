export const ROUTE_PATHS = {
  HOME: '/',
  CONTACTS: '/contacts',
  ABOUT: '/about',
} as const;

export interface Contact {
  id: string;
  name: string;
  course: string;
  organization: string;
  department: string;
  position: string;
  otherInfo?: string;
  createdAt: string;
}

export interface ContactFormData {
  name: string;
  course: string;
  organization: string;
  department: string;
  position: string;
  otherInfo?: string;
}

export const COURSE_OPTIONS = [
  '석사과정 21학번',
  '석사과정 22학번',
  '석사과정 23학번',
  '석사과정 24학번',
  '석사과정 25학번',
  '박사과정 21학번',
  '박사과정 22학번',
  '박사과정 23학번',
  '박사과정 24학번',
  '학사과정 15학번',
  '학사과정 16학번',
  '학사과정 17학번',
  '학사과정 18학번',
  '학사과정 19학번',
  '학사과정 20학번',
  '최고경영자과정',
  '기타',
] as const;

export function formatPhoneNumber(value: string): string {
  if (!value) return value;
  const phoneNumber = value.replace(/[^\d]/g, '');
  const phoneNumberLength = phoneNumber.length;
  if (phoneNumberLength < 4) return phoneNumber;
  if (phoneNumberLength < 8) {
    return `${phoneNumber.slice(0, 3)}-${phoneNumber.slice(3)}`;
  }
  return `${phoneNumber.slice(0, 3)}-${phoneNumber.slice(3, 7)}-${phoneNumber.slice(7, 11)}`;
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}