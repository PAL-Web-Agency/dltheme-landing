import Link from 'next/link';
import { Hero } from '@/components/Hero';
import { TemplateGrid } from '@/components/TemplateGallery';
import {
  ArrowRight,
  BagIcon,
  BedIcon,
  BuildingIcon,
  ChatIcon,
  CheckIcon,
  CodeIcon,
  CupIcon,
  DeviceIcon,
  LayoutIcon,
  MapIcon,
  PaletteIcon,
  RocketIcon,
  SearchIcon,
  ShieldIcon,
  SparkleIcon,
} from '@/components/icons';
import { btn, CtaBand, SectionHead } from '@/components/ui';
import { templates } from '@/data/templates';
import { site } from '@/lib/site';
import { businessJsonLd, JsonLd } from '@/lib/jsonld';

const services = [
  {
    icon: BuildingIcon,
    title: 'Thiết kế website giới thiệu doanh nghiệp',
    text: [
      'Website giúp công ty giới thiệu thông tin, lĩnh vực hoạt động, dịch vụ, dự án và thông tin liên hệ. Giao diện được xây dựng theo hình ảnh thương hiệu, giúp khách hàng dễ tìm hiểu về doanh nghiệp.',
    ],
  },
  {
    icon: BagIcon,
    title: 'Thiết kế website bán hàng, thương mại điện tử',
    text: [
      'Website bán hàng giúp cửa hàng giới thiệu sản phẩm, phân loại danh mục, hiển thị giá và hỗ trợ khách đặt mua trực tuyến. Tùy nhu cầu, website có thể triển khai giỏ hàng, quản lý sản phẩm, đơn hàng và các chức năng hỗ trợ bán hàng.',
      'Phù hợp với cửa hàng đặc sản, thực phẩm, nông sản, thời trang, mỹ phẩm, đồ gia dụng và nhiều ngành nghề khác.',
    ],
  },
  {
    icon: CupIcon,
    title: 'Thiết kế website nhà hàng, quán ăn, quán cà phê',
    text: [
      'Website giúp nhà hàng giới thiệu không gian quán, thực đơn, món ăn, bảng giá, địa chỉ và thông tin liên hệ. Hình ảnh được bố trí để khách hàng dễ tham khảo trước khi đến quán.',
      'Tùy vào mô hình kinh doanh, website có thể triển khai chức năng đặt bàn hoặc liên hệ trực tiếp với nhà hàng.',
    ],
  },
  {
    icon: BedIcon,
    title: 'Thiết kế website khách sạn, resort, homestay',
    text: [
      'Website khách sạn và homestay tập trung giới thiệu phòng nghỉ, hình ảnh thực tế, tiện ích, dịch vụ và vị trí lưu trú. Website có thể tích hợp chức năng đặt phòng để khách thuận tiện xem thông tin từng loại phòng, tham khảo giá và gửi yêu cầu đặt phòng.',
    ],
  },
  {
    icon: SparkleIcon,
    title: 'Thiết kế website spa, salon và dịch vụ làm đẹp',
    text: [
      'Website giúp giới thiệu dịch vụ, bảng giá, hình ảnh không gian, đội ngũ và thông tin tư vấn. Khách hàng có thể tham khảo các dịch vụ và liên hệ đặt lịch. PAL có thể triển khai chức năng đặt lịch để khách chủ động chọn dịch vụ và thời gian phù hợp.',
    ],
  },
  {
    icon: MapIcon,
    title: 'Thiết kế website du lịch, công ty lữ hành',
    text: [
      'Website giúp giới thiệu tour, điểm đến, lịch trình và các dịch vụ du lịch. Cách trình bày tập trung vào hình ảnh và thông tin cần thiết để khách dễ tham khảo về lịch trình. Có thể bổ sung thêm chức năng đăng ký tour, gửi yêu cầu tư vấn hoặc đặt dịch vụ du lịch.',
    ],
  },
  {
    icon: RocketIcon,
    title: 'Thiết kế landing page',
    text: [
      'Landing page phù hợp khi bạn muốn giới thiệu một sản phẩm, dịch vụ hoặc chương trình cụ thể. Nội dung được sắp xếp tập trung, giúp khách nhanh chóng nắm được thông tin và thực hiện hành động như gọi điện, nhắn tin hoặc gửi yêu cầu tư vấn.',
    ],
  },
];

const customPoints = [
  'Bố cục riêng, phong cách thiết kế khác biệt',
  'Chức năng đặc thù theo cách doanh nghiệp vận hành',
  'Bắt đầu từ ý tưởng của bạn, không bắt buộc chọn mẫu',
  'Thống nhất phương án và chi phí trước khi thực hiện',
];

const reasons = [
  {
    icon: PaletteIcon,
    title: 'Giao diện phù hợp với thương hiệu',
    text: 'Logo, màu sắc, hình ảnh và nội dung được điều chỉnh theo nhận diện của cửa hàng hoặc doanh nghiệp.',
  },
  {
    icon: LayoutIcon,
    title: 'Có thể chọn mẫu hoặc thiết kế riêng',
    text: 'Bạn có thể lựa chọn mẫu demo để triển khai nhanh hơn hoặc yêu cầu PAL thiết kế giao diện hoàn toàn mới theo ý tưởng riêng.',
  },
  {
    icon: CodeIcon,
    title: 'Lập trình chức năng theo nhu cầu',
    text: 'Tùy vào mục đích sử dụng, website có thể được xây dựng thêm các chức năng phục vụ bán hàng, đặt lịch, đặt phòng, đặt bàn hoặc những nhu cầu riêng khác.',
  },
  {
    icon: DeviceIcon,
    title: 'Hiển thị tốt trên điện thoại',
    text: 'Website được tối ưu giao diện trên nhiều kích thước màn hình để khách hàng thuận tiện xem thông tin và liên hệ.',
  },
  {
    icon: SearchIcon,
    title: 'Chú trọng các yếu tố SEO cơ bản',
    text: 'PAL chú trọng các yếu tố nền tảng như tiêu đề trang, mô tả, cấu trúc nội dung và khả năng hiển thị trên thiết bị di động để hỗ trợ website thân thiện hơn với công cụ tìm kiếm.',
  },
  {
    icon: ChatIcon,
    title: 'Trao đổi chi phí trước khi triển khai',
    text: 'PAL tư vấn loại website và các chức năng cần thiết, sau đó trao đổi chi phí để khách hàng chủ động lựa chọn phương án phù hợp.',
  },
  {
    icon: ShieldIcon,
    title: 'Bàn giao và hướng dẫn sử dụng',
    text: 'Sau khi hoàn thiện, PAL hỗ trợ cấu hình tên miền, HTTPS và hướng dẫn khách hàng sử dụng, chỉnh sửa những nội dung cơ bản trên website.',
  },
];

const steps = [
  {
    title: 'Trao đổi nhu cầu',
    text: 'Bạn chia sẻ lĩnh vực kinh doanh, mục đích làm website và những chức năng mong muốn. PAL tư vấn hướng triển khai phù hợp và báo giá.',
  },
  {
    title: 'Chọn mẫu hoặc thống nhất thiết kế riêng',
    text: 'Bạn có thể chọn một mẫu demo hiện có hoặc trao đổi ý tưởng để PAL xây dựng giao diện riêng. Sau đó, hai bên thống nhất phương án triển khai.',
  },
  {
    title: 'Thiết kế và hoàn thiện website',
    text: 'PAL tiến hành thiết kế giao diện, lập trình các chức năng đã thống nhất và đưa nội dung, hình ảnh lên website.',
  },
  {
    title: 'Kiểm tra và bàn giao',
    text: 'Website được kiểm tra trước khi bàn giao. PAL hỗ trợ cấu hình tên miền và hướng dẫn khách hàng sử dụng.',
  },
];

const featured = ['hotel-da-lat', 'smart-booking', 'coffee', 'spa']
  .map((s) => templates.find((t) => t.slug === s))
  .filter((t) => t !== undefined);

export default function Home() {
  return (
    <>
      <JsonLd data={businessJsonLd} />
      <Hero />

      {/* Loại website */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <SectionHead eyebrow="Dịch vụ" title="PAL thiết kế những loại website nào?" center>
          Mỗi lĩnh vực kinh doanh có cách giới thiệu sản phẩm và tiếp cận khách hàng khác nhau. PAL nhận thiết kế website cho nhiều ngành
          nghề, từ giới thiệu doanh nghiệp, bán hàng đến nhà hàng, khách sạn, du lịch và các dịch vụ chuyên biệt.
        </SectionHead>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <li key={s.title} className="rounded-2xl border border-line bg-white p-6 transition-shadow hover:shadow-[0_18px_40px_-28px_rgba(31,35,40,.5)]">
              <span className="grid size-12 place-items-center rounded-xl bg-accent-soft text-accent-ink">
                <s.icon width={24} height={24} />
              </span>
              <h3 className="mt-5 text-lg leading-snug font-semibold">{s.title}</h3>
              {s.text.map((t) => (
                <p key={t} className="mt-2 text-sm leading-relaxed text-ink-2">
                  {t}
                </p>
              ))}
            </li>
          ))}
          <li className="flex flex-col justify-between rounded-2xl border border-dashed border-accent/50 bg-accent-soft/40 p-6">
            <div>
              <h3 className="text-lg leading-snug font-semibold">Ngành nghề khác?</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">
                Kể PAL nghe bạn kinh doanh gì, PAL tư vấn loại website và chức năng phù hợp.
              </p>
            </div>
            <Link href="/lien-he" className="mt-5 inline-flex items-center gap-2 font-semibold text-accent-ink hover:underline">
              Nhận tư vấn <ArrowRight width={16} height={16} />
            </Link>
          </li>
        </ul>
      </section>

      {/* Mẫu nổi bật */}
      <section className="border-y border-line bg-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <SectionHead eyebrow="Mẫu giao diện" title="Xem mẫu website và trải nghiệm demo trước khi lựa chọn" />
            </div>
            <div className="space-y-4 leading-relaxed text-ink-2 lg:col-span-7 lg:pt-8">
              <p>Nếu chưa có ý tưởng cụ thể về giao diện, bạn có thể tham khảo các mẫu website PAL đang triển khai.</p>
              <p>
                PAL liên tục bổ sung các mẫu demo thuộc nhiều lĩnh vực khác nhau. Mỗi mẫu có cách bố trí và phong cách riêng, giúp bạn dễ
                hình dung website sau khi hoàn thiện.
              </p>
              <p>
                Bạn có thể mở bản demo để xem trực tiếp trên điện thoại hoặc máy tính, từ đó lựa chọn giao diện phù hợp với công việc kinh
                doanh của mình.
              </p>
              <p>Khi triển khai, PAL có thể điều chỉnh logo, màu sắc, hình ảnh, nội dung và các mục trên website theo thương hiệu của bạn.</p>
              <Link href="/mau-giao-dien" className={`${btn.outline} mt-2`}>
                Xem tất cả mẫu giao diện <ArrowRight width={16} height={16} />
              </Link>
            </div>
          </div>
          <TemplateGrid list={featured} />
        </div>
      </section>

      {/* Thiết kế riêng */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <SectionHead eyebrow="Theo yêu cầu" title="Thiết kế website riêng theo yêu cầu">
              <p>Không phải doanh nghiệp nào cũng tìm được mẫu giao diện phù hợp hoàn toàn với nhu cầu của mình.</p>
              <p className="mt-4">
                Nếu bạn muốn có bố cục riêng, phong cách thiết kế khác biệt hoặc cần những chức năng đặc thù, PAL nhận thiết kế giao diện và
                lập trình website theo yêu cầu.
              </p>
              <p className="mt-4">
                Bạn không bắt buộc phải chọn một mẫu có sẵn. PAL có thể bắt đầu từ ý tưởng của bạn, tìm hiểu cách hoạt động của doanh nghiệp
                và xây dựng phương án giao diện và chức năng phù hợp.
              </p>
              <p className="mt-4">
                Trước khi triển khai, PAL sẽ trao đổi để hiểu lĩnh vực kinh doanh, mục đích sử dụng và những tính năng bạn cần. Hai bên
                thống nhất phương án và chi phí trước khi bắt đầu thực hiện.
              </p>
            </SectionHead>
          </div>
          <div className="rounded-3xl bg-paper-2/70 p-6 sm:p-8 lg:col-span-5">
            <ul className="space-y-4">
              {customPoints.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-accent text-white">
                    <CheckIcon width={14} height={14} strokeWidth={2.6} />
                  </span>
                  <span className="font-medium">{p}</span>
                </li>
              ))}
            </ul>
            <Link href="/lien-he?mau=theo-yeu-cau" className={`${btn.primary} mt-8 w-full`}>
              Trao đổi ý tưởng với PAL <ArrowRight width={16} height={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Lý do chọn */}
      <section className="border-t border-line bg-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
              <SectionHead eyebrow="Vì sao chọn PAL" title="Vì sao nên chọn PAL Web Agency?">
                PAL hướng đến việc làm website phù hợp với nhu cầu sử dụng thực tế, thay vì chỉ tập trung vào hình thức giao diện.
              </SectionHead>
              <Link href="/gioi-thieu" className="mt-8 inline-flex items-center gap-2 font-semibold text-accent-ink hover:underline">
                Tìm hiểu về PAL <ArrowRight width={16} height={16} />
              </Link>
            </div>
            <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
              {reasons.map((r) => (
                <li key={r.title} className="rounded-2xl bg-paper-2/70 p-6 sm:last:col-span-2">
                  <r.icon width={26} height={26} className="text-accent-ink" />
                  <h3 className="mt-4 font-semibold">{r.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{r.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Quy trình */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
          <SectionHead eyebrow="Quy trình" title="Quy trình thiết kế website tại PAL" center>
            Việc triển khai website được thực hiện qua các bước rõ ràng để khách hàng dễ theo dõi.
          </SectionHead>
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="relative rounded-2xl border border-line bg-white p-6">
                <span className="text-xs font-semibold tracking-[0.14em] text-accent-ink uppercase">Bước {i + 1}</span>
                <h3 className="mt-2 font-semibold">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10 text-center text-sm text-muted">
            Có câu hỏi? Gọi{' '}
            <a href={`tel:${site.phone}`} className="font-semibold text-accent-ink">
              {site.phoneDisplay}
            </a>{' '}
            hoặc xem{' '}
            <Link href="/gioi-thieu#hoi-dap" className="font-semibold text-accent-ink underline-offset-4 hover:underline">
              câu hỏi thường gặp
            </Link>
            .
          </p>
        </div>
      </section>

      <div className="border-t border-line pt-20 lg:pt-28">
        <CtaBand
          title="Cần thiết kế website? Hãy trao đổi với PAL"
          alwaysCall
          text={
            <>
              <p>
                Dù bạn đang cần website giới thiệu công ty, website bán hàng, website đặt lịch hay một website được thiết kế và lập trình
                riêng, PAL đều sẵn sàng trao đổi để tìm hướng triển khai phù hợp.
              </p>
              <p className="mt-3">
                Bạn chỉ cần chia sẻ lĩnh vực kinh doanh, mục đích làm website và những chức năng mong muốn. PAL sẽ tư vấn phương án phù hợp
                để bạn cân nhắc trước khi bắt đầu.
              </p>
            </>
          }
        >
          <dl className="mt-6 grid gap-x-6 gap-y-1 text-sm text-white/90 sm:grid-cols-[auto_1fr]">
            <dt className="font-semibold text-white">Điện thoại:</dt>
            <dd>
              <a href={`tel:${site.phone}`} className="hover:underline">
                {site.phoneDisplay}
              </a>
            </dd>
            <dt className="font-semibold text-white">Hotline:</dt>
            <dd>
              <a href={`tel:${site.phone2}`} className="hover:underline">
                {site.phone2Display}
              </a>
            </dd>
            <dt className="font-semibold text-white">Email:</dt>
            <dd>
              <a href={`mailto:${site.email}`} className="hover:underline">
                {site.email}
              </a>
            </dd>
          </dl>
        </CtaBand>
      </div>
    </>
  );
}
