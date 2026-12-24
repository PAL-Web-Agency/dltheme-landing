// Danh sách mẫu giao diện. Thêm mẫu mới: thêm 1 object vào đây,
// rồi chạy `pnpm shots <slug>` để tạo ảnh xem trước.

export const DEMO_BASE = 'http://demo.palwebagency.com';

export type Category = 'du-lich' | 'lam-dep' | 'an-uong' | 'dich-vu' | 'ban-hang' | 'the-thao';

export const categories: { id: Category | 'all'; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'du-lich', label: 'Du lịch & khách sạn' },
  { id: 'lam-dep', label: 'Làm đẹp & spa' },
  { id: 'an-uong', label: 'Nhà hàng & cà phê' },
  { id: 'dich-vu', label: 'Dịch vụ' },
  { id: 'ban-hang', label: 'Bán hàng' },
  { id: 'the-thao', label: 'Thể thao' },
];

export type Template = {
  slug: string;
  name: string;
  industry: string;
  category: Category;
  /** Màu chủ đạo của mẫu, dùng làm điểm nhấn nhỏ trên thẻ */
  color: string;
  /** Link demo riêng, nếu mẫu không nằm trên DEMO_BASE */
  demo?: string;
};

export const demoUrl = (t: Pick<Template, 'slug' | 'demo'>) => t.demo ?? `${DEMO_BASE}/${t.slug}/`;

export const templates: Template[] = [
  {
    slug: 'pnp-travel',
    name: 'PNP Travel Việt',
    industry: 'Công ty du lịch, đặt tour',
    category: 'du-lich',
    color: '#1f7a2e',
    demo: 'https://pnptravelviet.com/',
  },
  {
    slug: 'da-lieu-thu-hien',
    name: 'Da liễu Thu Hiền',
    industry: 'Phòng khám da liễu, thẩm mỹ',
    category: 'lam-dep',
    color: '#3aa59a',
    demo: 'https://dalieuthuhien.vn/',
  },
  {
    slug: 'thiet-ke-noi-that',
    name: 'DLTheme Interior',
    industry: 'Thiết kế, thi công nội thất',
    category: 'dich-vu',
    color: '#a5502d',
  },
  {
    slug: 'hotel-da-lat',
    name: 'Thông Reo Hotel',
    industry: 'Khách sạn, homestay, resort nghỉ dưỡng',
    category: 'du-lich',
    color: '#1d3a30',
  },
  {
    slug: 'hotel-da-nang',
    name: 'Sóng Biếc Hotel',
    industry: 'Khách sạn biển, đặt phòng trực tuyến',
    category: 'du-lich',
    color: '#e2764f',
  },
  {
    slug: 'tu-van-du-hoc-xkld',
    name: 'DL Global',
    industry: 'Tư vấn du học, xuất khẩu lao động',
    category: 'dich-vu',
    color: '#0a9e8f',
  },
  {
    slug: 'bicycle-sport',
    name: 'DLTheme Bike',
    industry: 'Cửa hàng xe đạp thể thao, xe đạp điện',
    category: 'the-thao',
    color: '#ff5b14',
  },
  {
    slug: 'hair-salon-men',
    name: 'DLTheme Barber',
    industry: 'Tiệm cắt tóc nam, barbershop',
    category: 'lam-dep',
    color: '#c62f3a',
  },
  {
    slug: 'spa',
    name: 'DLTheme Spa',
    industry: 'Spa, massage, chăm sóc da, đặt lịch trị liệu',
    category: 'lam-dep',
    color: '#4a2c22',
  },
  {
    slug: 'solar-energy',
    name: 'Điện Mặt Trời',
    industry: 'Điện mặt trời áp mái, năng lượng tái tạo',
    category: 'dich-vu',
    color: '#1e8a3c',
  },
  {
    slug: 'house-construction-services',
    name: 'DL Building',
    industry: 'Xây nhà trọn gói, sửa chữa, cải tạo nhà',
    category: 'dich-vu',
    color: '#e0662b',
  },
  {
    slug: 'coffee',
    name: 'Mộc Coffee',
    industry: 'Quán cà phê, tiệm bánh',
    category: 'an-uong',
    color: '#3d2416',
  },
  {
    slug: 'com-restaurant',
    name: 'DLRestaurant',
    industry: 'Nhà hàng, ẩm thực Việt',
    category: 'an-uong',
    color: '#6e1a26',
  },
  {
    slug: 'ban-mat-ong',
    name: 'Mật Ong Đại Ngàn',
    industry: 'Cửa hàng mật ong, nông sản, đặc sản',
    category: 'ban-hang',
    color: '#e8960c',
  },
  {
    slug: 'pet-care-services',
    name: 'Lông Xù Pet House',
    industry: 'Spa, khách sạn chó mèo, thú y, phụ kiện',
    category: 'dich-vu',
    color: '#1a9e93',
  },
  {
    slug: 'clean-service',
    name: 'Dịch Vụ Dọn Nhà',
    industry: 'Dọn nhà, tổng vệ sinh, văn phòng, giặt sofa',
    category: 'dich-vu',
    color: '#0e8fb3',
  },
  {
    slug: 'ship',
    name: 'Cao Nguyên Express',
    industry: 'Chành xe ghép hàng, kho bãi, chở nông sản',
    category: 'dich-vu',
    color: '#1b4d3e',
  },
  {
    slug: 'pickleball',
    name: 'Dink Ban Mê Pickleball',
    industry: 'Sân pickleball, lớp học, giải đấu',
    category: 'the-thao',
    color: '#c99a55',
  },
  {
    slug: 'painting',
    name: 'DL Painting',
    industry: 'Sơn nhà, phối màu, cửa hàng sơn có sơn thử online',
    category: 'dich-vu',
    color: '#ff6a3d',
  },
  {
    slug: 'dentistry',
    name: 'DL Dentistry',
    industry: 'Nha khoa gia đình & thẩm mỹ, đặt lịch khám online',
    category: 'lam-dep',
    color: '#5b4fe0',
  },
  {
    slug: 'phone-ecom',
    name: 'Nova Mobile',
    industry: 'Cửa hàng điện thoại, giới thiệu máy & tư vấn mua',
    category: 'ban-hang',
    color: '#0f6e5c',
  },
  {
    slug: 'phone-store',
    name: 'PAL Mobile',
    industry: 'Mua bán, sửa chữa điện thoại, iPad, laptop',
    category: 'ban-hang',
    color: '#ffc709',
  },
  {
    slug: 'homestay',
    name: 'PAL Homestay',
    industry: 'Homestay thuê theo giờ, qua đêm, đặt phòng online',
    category: 'du-lich',
    color: '#96b85f',
  },
  {
    slug: 'nha-dat',
    name: 'PAL Nhà Đất',
    industry: 'Bất động sản, mua bán, ký gửi nhà đất',
    category: 'dich-vu',
    color: '#d32a4e',
  },
  {
    slug: 'studio-anh-cuoi',
    name: 'PAL Wedding',
    industry: 'Studio ảnh cưới, cho thuê váy cưới, áo dài',
    category: 'dich-vu',
    color: '#3a1230',
  },
  {
    slug: 'gara-oto',
    name: 'PAL Auto',
    industry: 'Gara, rửa xe, chăm sóc ô tô, đặt lịch online',
    category: 'dich-vu',
    color: '#1a3adc',
  },
  {
    slug: 'thue-xe-du-lich',
    name: 'PAL Car',
    industry: 'Cho thuê xe tự lái, xe du lịch có tài xế, đặt xe online',
    category: 'du-lich',
    color: '#0b4650',
  },
  {
    slug: 'thue-xe',
    name: 'PAL Rent',
    industry: 'Cho thuê xe tự lái, giao diện minh họa phong cảnh',
    category: 'du-lich',
    color: '#d92b1c',
  },
  {
    slug: 'smart-booking',
    name: 'Smart Booking',
    industry: 'Tiệm nail, salon làm đẹp có đặt lịch',
    category: 'lam-dep',
    color: '#b8994f',
    demo: 'https://dltheme-smart-booking.site.je/',
  },
];
