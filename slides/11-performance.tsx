import { Coins, Gauge, Layers3, Zap } from 'lucide-react';
import { SlideLayout } from '../components/SlideLayout';
import { AnimatedContainer, AnimatedItem } from '../components/AnimatedText';
import { BulletList, ImagePanel, SlideHeader } from '../components/SlidePrimitives';
import { GlassCard } from '../components/GlassCard';
import { MetricsCard } from '../components/MetricsCard';

const optimizationPillars = [
  'Provider router tối ưu mô hình theo độ phức tạp, dữ liệu nhạy cảm và chi phí để giảm lãng phí token.',
  'Caching, semantic retrieval và tái sử dụng context giúp giảm độ trễ, giảm số lần gọi model và tăng tính nhất quán.',
  'Tách tool execution, batching và worker concurrency giúp hệ thống giữ throughput cao khi workload tăng mạnh.',
];

const performanceCards = [
  { title: 'Routing optimization', subtitle: 'Chọn đúng model cho đúng loại tác vụ để giữ cân bằng giữa tốc độ và chất lượng.', icon: <Layers3 size={20} />, accent: 'cyan' as const },
  { title: 'Caching strategies', subtitle: 'Redis cache, semantic cache và response reuse cho các truy vấn lặp lại.', icon: <Zap size={20} />, accent: 'blue' as const },
  { title: 'Context efficiency', subtitle: 'Giảm token dư thừa bằng retrieval có chọn lọc và cấu trúc prompt ngắn gọn.', icon: <Gauge size={20} />, accent: 'violet' as const },
];

export default function PerformanceSlide() {
  return (
    <SlideLayout>
      <AnimatedContainer className="grid h-full gap-7 xl:grid-cols-[0.98fr_1.02fr]">
        <div className="flex flex-col gap-6">
          <AnimatedItem>
            <SlideHeader
              eyebrow="Hiệu năng & tối ưu chi phí"
              title={<>Tăng tốc hệ thống mà vẫn <span className="title-gradient">kiểm soát chi phí</span></>}
              description="Mục tiêu hiệu năng của OpenClaw không chỉ là giảm latency, mà còn tối ưu toàn bộ vòng đời xử lý để giảm lãng phí token, tăng throughput và duy trì trải nghiệm phản hồi ổn định."
            />
          </AnimatedItem>

          <AnimatedItem>
            <BulletList items={optimizationPillars} />
          </AnimatedItem>

          <AnimatedItem className="grid gap-4 md:grid-cols-2">
            <MetricsCard metric="< 800ms" label="TTFT mục tiêu" description="Tối ưu cho các luồng hội thoại và phản hồi thời gian thực" accentColor="cyan" />
            <MetricsCard metric="-40%" label="Giảm chi phí" description="Nhờ routing, cache và tối ưu context window" accentColor="gold" />
            <MetricsCard metric="10k" label="Req/min/node" description="Khả năng xử lý cao với batching và concurrency hợp lý" accentColor="blue" />
            <MetricsCard metric="90%" label="Cache hit rate" description="Tối ưu cho truy vấn lặp lại và semantic retrieval" accentColor="green" />
          </AnimatedItem>
        </div>

        <div className="grid gap-5 xl:grid-rows-[1fr_auto]">
          <AnimatedItem>
            <ImagePanel
              src="/images/summary.png"
              alt="Minh họa các trụ cột hiệu năng của OpenClaw"
              caption="Hiệu năng được tối ưu ở nhiều lớp: routing, memory, cache và công cụ thực thi song song, thay vì chỉ tối ưu một mô hình đơn lẻ."
              className="image-panel-compact h-full"
              fit="contain"
            />
          </AnimatedItem>

          <AnimatedItem className="grid gap-4 xl:grid-cols-[1.08fr_0.92fr]">
            <div className="grid gap-4 md:grid-cols-3 xl:grid-cols-1">
              {performanceCards.map((card) => (
                <GlassCard key={card.title} title={card.title} subtitle={card.subtitle} icon={card.icon} accent={card.accent} compact />
              ))}
            </div>
            <div className="glass-panel rounded-[26px] p-5 min-w-[240px]">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-2xl bg-[var(--accent-gold)]/12 p-3 text-[var(--accent-gold)]">
                  <Coins size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent-gold)]">Cost awareness</p>
                  <h3 className="mt-1 text-lg font-bold text-white">Tối ưu chi phí có chủ đích</h3>
                </div>
              </div>
              <p className="text-sm leading-6 text-[var(--text-secondary)]">
                OpenClaw ưu tiên dùng model mạnh khi thật sự cần reasoning sâu, còn các bước phân loại, tóm tắt, tiền xử lý hoặc truy vấn lặp lại sẽ được điều phối sang những chiến lược rẻ hơn và nhanh hơn.
              </p>
            </div>
          </AnimatedItem>
        </div>
      </AnimatedContainer>
    </SlideLayout>
  );
}
