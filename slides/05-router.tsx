import { BrainCircuit, CloudCog, Coins, Lock } from 'lucide-react';
import { SlideLayout } from '../components/SlideLayout';
import { AnimatedContainer, AnimatedItem } from '../components/AnimatedText';
import { AccentBadge, BulletList, ImagePanel, SlideHeader } from '../components/SlidePrimitives';
import { GlassCard } from '../components/GlassCard';
import { MetricsCard } from '../components/MetricsCard';

const rules = [
  'Tác vụ phức tạp nhưng dữ liệu không nhạy cảm có thể đi tới cloud model chất lượng cao.',
  'Tác vụ có dữ liệu nhạy cảm sẽ được ưu tiên route đến local model để giữ quyền kiểm soát dữ liệu.',
  'Các job tóm tắt, phân loại hoặc tiền xử lý có thể dùng các provider nhanh hơn và rẻ hơn để tối ưu chi phí.',
];

const providers = [
  { title: 'GPT / Claude', subtitle: 'Reasoning sâu, phân tích tài liệu dài, orchestration phức tạp', accent: 'cyan' as const, icon: <CloudCog size={20} /> },
  { title: 'Gemini', subtitle: 'Khả năng multimodal và tích hợp hệ sinh thái tốt', accent: 'blue' as const, icon: <BrainCircuit size={20} /> },
  { title: 'Qwen / Mistral local', subtitle: 'Nhanh, tiết kiệm chi phí cho phân loại và tiền xử lý', accent: 'green' as const, icon: <Coins size={20} /> },
  { title: 'Llama local', subtitle: 'Phù hợp cho workload nhạy cảm hoặc yêu cầu chạy on-premise', accent: 'violet' as const, icon: <Lock size={20} /> },
];

export default function ProviderRouterSlide() {
  return (
    <SlideLayout>
      <AnimatedContainer className="grid h-full gap-7 xl:grid-cols-[0.88fr_1.12fr]">
        <div className="flex flex-col gap-6">
          <AnimatedItem>
            <SlideHeader
              eyebrow="Provider router"
              title={<>Chọn đúng mô hình cho <span className="title-gradient">đúng nhiệm vụ</span></>}
              description="Provider router là lớp quyết định model nào sẽ được dùng cho từng yêu cầu, cân bằng giữa chất lượng suy luận, độ nhạy dữ liệu, chi phí và độ trễ."
            />
          </AnimatedItem>

          <AnimatedItem>
            <BulletList items={rules} />
          </AnimatedItem>

          <AnimatedItem className="glass-panel rounded-[26px] p-5">
            <div className="flex flex-wrap gap-3">
              <AccentBadge tone="cyan">Complex reasoning</AccentBadge>
              <AccentBadge tone="green">Sensitive data</AccentBadge>
              <AccentBadge tone="gold">Cost aware</AccentBadge>
              <AccentBadge tone="violet">Fallback ready</AccentBadge>
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <MetricsCard metric="< 1s" label="Latency mục tiêu" description="Ưu tiên provider nhanh cho bước tiền xử lý và phân loại" accentColor="cyan" />
              <MetricsCard metric="2 tầng" label="Fallback" description="Primary fail sẽ chuyển sang provider dự phòng với retry/backoff" accentColor="violet" />
            </div>
          </AnimatedItem>
        </div>

        <div className="grid gap-5 xl:grid-rows-[1fr_auto]">
          <AnimatedItem>
            <ImagePanel
              src="/images/router.png"
              alt="Minh họa routing strategy"
              caption="Router không chỉ quyết định model nào mạnh hơn, mà còn quyết định model nào phù hợp nhất với yêu cầu về chất lượng, độ nhạy dữ liệu và chi phí xử lý."
              className="h-full min-h-[390px]"
            />
          </AnimatedItem>

          <AnimatedItem className="grid gap-4 md:grid-cols-2">
            {providers.map((provider) => (
              <GlassCard key={provider.title} title={provider.title} subtitle={provider.subtitle} icon={provider.icon} accent={provider.accent} compact />
            ))}
          </AnimatedItem>
        </div>
      </AnimatedContainer>
    </SlideLayout>
  );
}
