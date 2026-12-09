import type { Metadata } from 'next';
import Link from 'next/link';
import { BrowserFrame, PhoneFrame } from '@/components/Frames';
import { TemplateGallery } from '@/components/TemplateGallery';
import { ArrowRight, CheckIcon } from '@/components/icons';
import { CtaBand, PageHero, SectionHead } from '@/components/ui';
import { categories, demoUrl, templates } from '@/data/templates';
import { pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';
import { JsonLd, ldId } from '@/lib/jsonld';

const seoTitle = 'Mẫu Website Đẹp, Đa Dạng Ngành Nghề - PAL Web Agency';
const seoDescription =
  'Khám phá các mẫu website do PAL thiết kế cho doanh nghiệp, bán hàng, nhà hàng, khách sạn, du lịch, spa và nhiều lĩnh vực khác. Xem demo và chọn giao diện phù hợp.';

export const metadata: Metadata = pageMeta({
  fullTitle: seoTitle,
  description: seoDescription,
  keywords: ['mẫu website', 'mẫu website đẹp', 'giao diện website', 'mẫu website theo ngành nghề', 'thiết kế website theo yêu cầu'],
  path: '/mau-giao-dien',
});

const categoryLabel = (c: string) => categories.find((x) => x.id === c)?.label;

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  '@id': `${site.url}/mau-giao-dien#mau`,
  name: 'Mẫu Website Đẹp, Đa Dạng Ngành Nghề',
  description: seoDescription,
  numberOfItems: templates.length,
  itemListElement: templates.map((t, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'CreativeWork',
      name: `Mẫu website ${t.name}`,
      description: t.industry,
      genre: categoryLabel(t.category),
      url: demoUrl(t),
      image: `${site.url}/templates/${t.slug}.webp`,
      inLanguage: 'vi',
      creator: { '@id': ldId('business') },
    },
  })),
};

const fields = [
  { name: 'Website doanh nghiệp', text: 'Giới thiệu công ty, lĩnh vực hoạt động, dịch vụ, dự án và thông tin liên hệ.' },
  { name: 'Website bán hàng', text: 'Trình bày sản phẩm, danh mục, giá bán và hỗ trợ khách hàng đặt mua.' },
  { name: 'Website nhà hàng, quán ăn', text: 'Giới thiệu thực đơn, hình ảnh món ăn, địa chỉ và thông tin đặt bàn.' },
  { name: 'Website khách sạn, homestay', text: 'Trưng bày phòng nghỉ, tiện ích, hình ảnh và thông tin đặt phòng.' },
  { name: 'Website du lịch', text: 'Giới thiệu tour, điểm đến, lịch trình và các dịch vụ du lịch.' },
  { name: 'Website spa, làm đẹp', text: 'Giới thiệu dịch vụ, bảng giá, hình ảnh và thông tin đặt lịch.' },
  { name: 'Landing page', text: 'Tập trung giới thiệu một sản phẩm, dịch vụ hoặc chương trình cụ thể.' },
];

export default function TemplatesPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        eyebrow="Mẫu giao diện"
        title="Mẫu Website Đẹp, Đa Dạng Ngành Nghề"
        aside={
          <div className="relative" aria-hidden>
            <div className="absolute inset-x-[6%] inset-y-[4%] rounded-[2rem] bg-accent-soft" />
            <div className="relative aspect-[10/9]">
              <BrowserFrame slug="painting" alt="" className="absolute top-0 left-0 w-[78%]" sizes="360px" loading="eager" />
              <BrowserFrame slug="hotel-da-lat" alt="" className="absolute top-[34%] right-0 w-[78%]" sizes="360px" loading="eager" />
              <PhoneFrame slug="solar-energy" alt="" className="absolute bottom-0 left-[6%] w-[24%]" sizes="110px" loading="eager" />
            </div>
          </div>
        }
      >
        <p>
          Bạn đang tìm một mẫu website phù hợp với công việc kinh doanh của mình? Tại PAL Web Agency, bạn có thể tham khảo nhiều giao diện
          website được thiết kế cho những nhu cầu khác nhau, từ giới thiệu doanh nghiệp, bán hàng đến nhà hàng, khách sạn, du lịch, spa và
          các lĩnh vực dịch vụ.
        </p>
        <p className="mt-4">
          Mỗi mẫu có cách bố trí nội dung và hình ảnh riêng. Bạn có thể xem trực tiếp bản demo để hình dung website sau khi hoàn thiện sẽ
          trông như thế nào, trước khi quyết định lựa chọn.
        </p>
      </PageHero>

      {/* Tham khảo theo lĩnh vực */}
      <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6 lg:pt-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
            <SectionHead eyebrow="Theo lĩnh vực" title="Tham khảo mẫu website theo lĩnh vực">
              <p>
                Không phải website nào cũng cần có giao diện giống nhau. Một cửa hàng bán hàng online sẽ cần cách trình bày sản phẩm rõ
                ràng, trong khi website khách sạn cần làm nổi bật hình ảnh phòng nghỉ và thông tin đặt phòng.
              </p>
              <p className="mt-4">PAL xây dựng các mẫu giao diện theo từng nhóm nhu cầu để bạn dễ tìm kiếm và tham khảo.</p>
              <p className="mt-4">Bạn có thể xem các mẫu bên dưới để tìm giao diện phù hợp với lĩnh vực của mình.</p>
            </SectionHead>
            <a href="#danh-sach-mau" className="mt-6 inline-flex items-center gap-2 font-semibold text-accent-ink hover:underline">
              Xem danh sách mẫu <ArrowRight width={16} height={16} className="rotate-90" />
            </a>
          </div>
          <ul className="divide-y divide-line rounded-2xl border border-line bg-white lg:col-span-7">
            {fields.map((f) => (
              <li key={f.name} className="flex items-start gap-4 p-5">
                <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-ink">
                  <CheckIcon width={15} height={15} strokeWidth={2.6} />
                </span>
                <div>
                  <h3 className="font-semibold">{f.name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-2">{f.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Danh sách mẫu demo */}
      <section id="danh-sach-mau" className="mx-auto max-w-6xl px-4 pt-16 pb-14 scroll-mt-20 sm:px-6 lg:pt-20 lg:pb-20">
        <TemplateGallery />
      </section>

      {/* Xem demo + thiết kế riêng */}
      <section className="border-y border-line bg-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-28">
          <SectionHead eyebrow="Xem demo" title="Xem demo trước khi lựa chọn">
            <p>
              PAL khuyến khích khách hàng xem trực tiếp website demo thay vì chỉ nhìn qua hình ảnh. Khi truy cập bản demo, bạn có thể xem
              cách bố trí trang chủ, các trang nội dung và giao diện trên điện thoại.
            </p>
            <p className="mt-4">
              Từ đó, bạn sẽ dễ hình dung hơn về website mình muốn xây dựng và biết được mẫu nào phù hợp với cách kinh doanh hiện tại.
            </p>
            <p className="mt-4">
              Nếu đã tìm được mẫu ưng ý, PAL có thể trao đổi để điều chỉnh logo, màu sắc, hình ảnh và nội dung theo thương hiệu của bạn.
            </p>
          </SectionHead>
          <div>
            <SectionHead eyebrow="Thiết kế riêng" title="Không tìm được mẫu phù hợp? PAL nhận thiết kế website riêng">
              <p>
                Các mẫu có sẵn giúp bạn tiết kiệm thời gian lựa chọn và có hình dung ban đầu về website. Tuy nhiên, nếu bạn có yêu cầu riêng
                về giao diện, cách trình bày hoặc chức năng, PAL cũng nhận thiết kế website theo nhu cầu.
              </p>
              <p className="mt-4">
                Trước khi bắt đầu, PAL sẽ trao đổi để hiểu lĩnh vực kinh doanh, mục đích sử dụng và những nội dung bạn muốn đưa lên website.
                Từ đó mới lựa chọn hướng thiết kế phù hợp, thay vì cố gắng đưa mọi doanh nghiệp vào cùng một mẫu giao diện.
              </p>
            </SectionHead>
            <Link
              href="/lien-he?mau=theo-yeu-cau"
              className="mt-6 inline-block font-semibold text-accent-ink underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
            >
              Kể PAL nghe ý tưởng website của bạn →
            </Link>
          </div>
        </div>
      </section>

      <div className="pt-20 lg:pt-28">
        <CtaBand
          title="Cùng PAL xây dựng website phù hợp với công việc kinh doanh của bạn"
          text="Dù bạn cần một website giới thiệu công ty, bán hàng online hay quảng bá dịch vụ, PAL luôn sẵn sàng trao đổi để tìm hướng triển khai phù hợp. Bạn có thể bắt đầu bằng cách chọn một mẫu demo đang có hoặc chia sẻ ý tưởng về website mà mình mong muốn. Liên hệ PAL Web Agency để được tư vấn làm website."
        />
      </div>
    </>
  );
}
