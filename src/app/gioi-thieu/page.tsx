import type { Metadata } from 'next';
import Link from 'next/link';
import { BrowserFrame, PhoneFrame } from '@/components/Frames';
import { btn, CtaBand, PageHero, SectionHead } from '@/components/ui';
import { pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';
import { JsonLd, ldId } from '@/lib/jsonld';

const seoTitle = 'PAL Web Agency – Giới Thiệu Đơn Vị Thiết Kế Website';
const seoDescription =
  'Tìm hiểu PAL Web Agency, đơn vị thiết kế và lập trình website. PAL chú trọng sự rõ ràng, phù hợp nhu cầu và cách làm việc thực tế với từng khách hàng.';

export const metadata: Metadata = pageMeta({
  fullTitle: seoTitle,
  description: seoDescription,
  keywords: ['PAL Web Agency', 'giới thiệu PAL Web Agency', 'đơn vị thiết kế website', 'thiết kế và lập trình website', 'làm website theo yêu cầu'],
  path: '/gioi-thieu',
});

const views = [
  {
    title: 'Website tốt không nhất thiết phải phức tạp',
    text: [
      'Một website có thể có rất nhiều tính năng, nhưng không phải doanh nghiệp nào cũng cần sử dụng tất cả.',
      'Với một cửa hàng nhỏ, điều quan trọng có thể chỉ là giới thiệu sản phẩm, địa chỉ, thông tin liên hệ và giúp khách dễ dàng đặt mua. Trong khi đó, một doanh nghiệp có quy trình hoạt động riêng có thể cần nhiều chức năng hơn.',
      'PAL luôn tìm hiểu nhu cầu trước khi đề xuất giải pháp. Chúng tôi ưu tiên những gì cần thiết, thay vì cố gắng thêm nhiều tính năng không phục vụ mục đích sử dụng.',
    ],
  },
  {
    title: 'Khách hàng cần hiểu rõ website mình đang làm',
    text: [
      'Không phải khách hàng nào cũng quen với những thuật ngữ kỹ thuật. Vì vậy, PAL cố gắng giải thích bằng cách dễ hiểu, từ giao diện, chức năng đến chi phí triển khai.',
      'Trước khi bắt đầu, khách hàng cần biết website sẽ có những phần nào, hoạt động ra sao và những hạng mục nào được thực hiện.',
      'Chúng tôi muốn khách hàng hiểu rõ sản phẩm mình nhận được, thay vì chỉ đồng ý làm website mà chưa hình dung được kết quả.',
    ],
  },
  {
    title: 'Mỗi doanh nghiệp có một nhu cầu khác nhau',
    text: [
      'Một cửa hàng bán hàng trực tuyến, một khách sạn hay một công ty dịch vụ sẽ có cách sử dụng website khác nhau.',
      'PAL không xem một mẫu giao diện là giải pháp phù hợp cho tất cả. Tùy trường hợp, khách hàng có thể lựa chọn mẫu demo để điều chỉnh hoặc trao đổi về phương án thiết kế và lập trình riêng.',
      'Điều quan trọng là website cần phù hợp với cách doanh nghiệp hoạt động và mục đích sử dụng lâu dài.',
    ],
  },
];

const values = [
  {
    title: 'Trao đổi rõ ràng',
    text: 'PAL trao đổi cụ thể về nhu cầu, giao diện, chức năng và chi phí trước khi triển khai. Những vấn đề liên quan đến kỹ thuật sẽ được giải thích theo cách dễ hiểu để khách hàng có thể đưa ra quyết định.',
  },
  {
    title: 'Khách hàng được xem trước',
    text: 'Trong quá trình thực hiện, PAL gửi đường dẫn bản nháp để khách hàng xem và góp ý. Bạn có thể kiểm tra giao diện trên điện thoại hoặc máy tính trước khi thống nhất hoàn thiện.',
  },
  {
    title: 'Tập trung vào nhu cầu thực tế',
    text: 'Không phải website nào cũng cần nhiều tính năng. PAL ưu tiên lựa chọn phương án phù hợp với quy mô, mục đích sử dụng và ngân sách của khách hàng.',
  },
  {
    title: 'Duy trì liên hệ sau bàn giao',
    text: 'Sau khi website hoàn thiện, khách hàng vẫn có thể liên hệ PAL qua điện thoại, Zalo hoặc email khi cần trao đổi về nội dung, hình ảnh và những vấn đề liên quan đến website.',
  },
];

const faqs = [
  {
    q: 'PAL có nhận làm website theo ý tưởng riêng không?',
    a: 'Có. PAL nhận thiết kế giao diện và lập trình website theo yêu cầu. Bạn có thể chia sẻ ý tưởng, bố cục mong muốn hoặc chức năng cần có để PAL trao đổi phương án thực hiện.',
  },
  {
    q: 'Tôi chưa biết nên làm website như thế nào thì bắt đầu từ đâu?',
    a: 'Bạn chỉ cần chia sẻ lĩnh vực kinh doanh và mục đích muốn làm website. PAL sẽ trao đổi để hiểu nhu cầu, từ đó gợi ý hướng triển khai phù hợp.',
  },
  {
    q: 'PAL có làm việc với khách hàng ở xa không?',
    a: 'Có. Khách hàng có thể trao đổi qua điện thoại, Zalo hoặc email. Các bản nháp website có thể được gửi qua đường dẫn để bạn xem và góp ý trực tuyến.',
  },
  {
    q: 'Chi phí làm website có được thông báo trước không?',
    a: 'Có. Chi phí được trao đổi dựa trên loại website, số lượng trang, giao diện và chức năng cần triển khai. PAL sẽ báo giá trước khi bắt đầu để khách hàng chủ động lựa chọn.',
  },
  {
    q: 'Tôi chưa có logo và hình ảnh thì có thể làm website không?',
    a: 'Bạn có thể trao đổi với PAL về tình trạng nội dung hiện có. PAL sẽ tư vấn những thông tin, hình ảnh cần chuẩn bị và hỗ trợ định hướng nội dung phù hợp với website.',
  },
];

const pageUrl = `${site.url}/gioi-thieu`;

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'AboutPage',
      '@id': `${pageUrl}#trang`,
      url: pageUrl,
      name: seoTitle,
      description: seoDescription,
      inLanguage: 'vi',
      isPartOf: { '@id': ldId('website') },
      about: { '@id': ldId('business') },
      mainEntity: { '@id': ldId('business') },
    },
    {
      '@type': 'FAQPage',
      '@id': `${pageUrl}#hoi-dap`,
      inLanguage: 'vi',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        eyebrow="Giới thiệu"
        title="PAL Web Agency – Làm website phù hợp với nhu cầu kinh doanh"
        aside={
          <div className="relative" aria-hidden>
            <div className="absolute inset-[6%] rounded-[2rem] bg-accent-soft" />
            <div className="relative mx-auto aspect-[10/8] max-w-[520px]">
              <BrowserFrame slug="hotel-da-nang" alt="" className="absolute top-[4%] left-0 w-[86%]" sizes="400px" loading="eager" />
              <PhoneFrame slug="spa" alt="" className="absolute right-[2%] bottom-0 w-[26%]" sizes="120px" loading="eager" />
            </div>
          </div>
        }
      >
        <p>
          PAL Web Agency là đơn vị thiết kế và phát triển website dành cho cửa hàng, doanh nghiệp và những người đang kinh doanh dịch vụ.
        </p>
        <p className="mt-4">
          Chúng tôi hiểu rằng không phải ai cũng có kiến thức về công nghệ hay biết bắt đầu làm website từ đâu. Có người chỉ cần một trang web
          giới thiệu cửa hàng, có người muốn bán hàng trực tuyến, cũng có doanh nghiệp cần một hệ thống được thiết kế riêng để phục vụ hoạt động
          của mình.
        </p>
        <p className="mt-4">
          Vì vậy, PAL chọn cách làm việc đơn giản: lắng nghe nhu cầu, giải thích rõ phương án và cùng khách hàng lựa chọn hướng triển khai phù
          hợp.
        </p>
        <p className="mt-4">
          Chúng tôi không đặt mục tiêu làm một website thật phức tạp. Điều PAL quan tâm là website đó có thực sự hữu ích với người sử dụng và
          phù hợp với công việc kinh doanh hay không.
        </p>
      </PageHero>

      {/* Quan điểm */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <SectionHead eyebrow="Về PAL" title="Quan điểm làm website của PAL" center />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {views.map((v) => (
            <article key={v.title} className="rounded-2xl border border-line bg-white p-6 sm:p-7">
              <h3 className="text-lg leading-snug font-semibold">{v.title}</h3>
              {v.text.map((t) => (
                <p key={t} className="mt-3 text-sm leading-relaxed text-ink-2">
                  {t}
                </p>
              ))}
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/mau-giao-dien" className={btn.primary}>
            Xem các mẫu giao diện
          </Link>
        </div>
      </section>

      {/* Bốn điều */}
      <section className="border-y border-line bg-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
          <SectionHead eyebrow="Cách PAL làm việc" title="Bốn điều PAL luôn chú trọng khi làm việc" center />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <li key={v.title} className="rounded-2xl bg-paper p-6">
                <span className="text-3xl font-semibold text-accent/70">0{i + 1}</span>
                <h3 className="mt-3 font-semibold">
                  <span className="sr-only">{i + 1}. </span>
                  {v.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Lâu dài */}
      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:py-28">
        <SectionHead eyebrow="Đồng hành" title="PAL hướng đến mối quan hệ làm việc lâu dài" center />
        <div className="mt-8 space-y-4 text-[1.05rem] leading-relaxed text-ink-2">
          <p>Với PAL, việc hoàn thành một website không chỉ dừng lại ở lúc giao diện được đưa lên internet.</p>
          <p>
            Trong quá trình kinh doanh, doanh nghiệp có thể thay đổi sản phẩm, cập nhật hình ảnh, bổ sung thông tin hoặc phát sinh nhu cầu mới.
            Website cũng cần được điều chỉnh để phù hợp với những thay đổi đó.
          </p>
          <p>
            PAL hướng đến cách làm việc rõ ràng và thuận tiện để khách hàng có thể trao đổi khi cần. Chúng tôi mong muốn mỗi website sau khi bàn
            giao đều có thể tiếp tục được sử dụng và phát triển theo nhu cầu của chủ sở hữu.
          </p>
        </div>
      </section>

      {/* Hỏi đáp */}
      <section id="hoi-dap" className="border-t border-line bg-white">
        <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:py-28">
          <SectionHead eyebrow="Hỏi đáp" title="Những câu hỏi thường gặp về PAL Web Agency" center />
          <div className="mt-10 space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-xl border border-line bg-white px-5 open:border-accent/50 open:bg-accent-soft/30">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 font-semibold [&::-webkit-details-marker]:hidden">
                  <h3>{f.q}</h3>
                  <span className="text-xl text-accent-ink transition-transform group-open:rotate-45" aria-hidden>
                    +
                  </span>
                </summary>
                <p className="pb-5 leading-relaxed text-ink-2">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <div className="border-t border-line pt-20 lg:pt-28">
        <CtaBand
          title="Kết nối với PAL Web Agency"
          ctaLabel="Liên hệ PAL"
          alwaysCall
          text={
            <>
              <p>Nếu bạn đang có ý tưởng xây dựng website nhưng chưa biết nên bắt đầu từ đâu, hãy chia sẻ nhu cầu với PAL.</p>
              <p className="mt-3">
                Chúng tôi sẵn sàng lắng nghe, trao đổi và cùng bạn tìm ra hướng triển khai phù hợp với công việc kinh doanh.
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
