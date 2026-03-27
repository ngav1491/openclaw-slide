import { ArrowRightLeft, BrainCircuit, ShieldCheck, Sparkles, Wrench } from 'lucide-react';
import { SlideLayout } from '../components/SlideLayout';
import { AnimatedContainer, AnimatedItem } from '../components/AnimatedText';
import { AccentBadge, ImagePanel, SlideHeader } from '../components/SlidePrimitives';
import { GlassCard } from '../components/GlassCard';

const closingPoints = [
  {
    title: 'Điều phối nhiều lớp',
    subtitle: 'Channel, runtime, provider, memory và tool layer phối hợp thành một chuỗi xử lý thống nhất.',
    icon: <ArrowRightLeft size={20} />,
    accent: 'cyan' as const,
  },
  {
    title: 'Bộ nhớ bền vững',
    subtitle: 'Memory được tổ chức thành tài sản dài hạn thay vì chỉ là lịch sử hội thoại ngắn hạn.',
    icon: <BrainCircuit size={20} />,
    accent: 'green' as const,
  },
  {
    title: 'Tool execution an toàn',
    subtitle: 'Mọi hành động đều đi qua validation, RBAC, sandbox và logging trước khi chạy.',
    icon: <Wrench size={20} />,
    accent: 'gold' as const,
  },
  {
    title: 'Sẵn sàng cho doanh nghiệp',
    subtitle: 'Governance, human-in-the-loop và mô hình triển khai scale ngang giúp dễ đưa vào thực tế.',
    icon: <ShieldCheck size={20} />,
    accent: 'violet' as const,
  },
];

export default function ClosingSlide() {
  return (
    <SlideLayout hasAccentBar={false}>
      <AnimatedContainer className="grid h-full gap-7 xl:grid-cols-[1.02fr_0.98fr]">
        <div className="flex flex-col justify-between gap-6">
          <div>
            <AnimatedItem>
              <SlideHeader
                eyebrow="Tổng kết & hỏi đáp"
                title={<>OpenClaw là một nền tảng <span className="title-gradient">AI Agent Orchestration</span> sẵn sàng cho vận hành thực tế</>}
                description="Thay vì chỉ tối ưu một lời gọi model, kiến trúc OpenClaw tập trung vào orchestration toàn hệ thống: quản lý ngữ cảnh, kích hoạt công cụ, điều phối workflow và kiểm soát rủi ro trong suốt vòng đời xử lý."
              />
            </AnimatedItem>

            <AnimatedItem className="mt-6 flex flex-wrap gap-3">
              <AccentBadge tone="cyan">Kiến trúc nhiều lớp</AccentBadge>
              <AccentBadge tone="green">Memory dài hạn</AccentBadge>
              <AccentBadge tone="gold">Tool-driven execution</AccentBadge>
              <AccentBadge tone="violet">Governance-ready</AccentBadge>
            </AnimatedItem>
          </div>

          <AnimatedItem className="grid gap-4 md:grid-cols-2">
            {closingPoints.map((point) => (
              <GlassCard
                key={point.title}
                title={point.title}
                subtitle={point.subtitle}
                icon={point.icon}
                accent={point.accent}
                compact
              />
            ))}
          </AnimatedItem>
        </div>

        <div className="grid gap-5 xl:grid-rows-[1fr_auto]">
          <AnimatedItem>
            <ImagePanel
              src="/images/qa.png"
              alt="Màn hình tổng kết và hỏi đáp OpenClaw"
              caption="Cảm ơn anh/chị đã theo dõi. Sẵn sàng trao đổi sâu hơn về kiến trúc, khả năng tích hợp và lộ trình triển khai OpenClaw."
              className="image-panel-compact h-full"
              fit="contain"
            />
          </AnimatedItem>

          <AnimatedItem className="glass-panel-strong rounded-[30px] p-6 text-center">
            <div className="mx-auto flex w-fit items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2">
              <Sparkles size={18} className="text-[var(--accent-cyan)]" />
              <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent-cyan)]">Q&amp;A</span>
            </div>
            <h2 className="mt-5 text-[2.35rem] font-bold tracking-[-0.04em] text-white">Cảm ơn anh/chị đã theo dõi</h2>
            <p className="mx-auto mt-3 max-w-[620px] text-base leading-7 text-[var(--text-secondary)]">
              Nếu cần, chúng ta có thể đi sâu vào từng lớp kiến trúc: provider router, memory, tool execution loop, security governance hoặc phương án triển khai phù hợp với tổ chức.
            </p>
          </AnimatedItem>
        </div>
      </AnimatedContainer>
    </SlideLayout>
  );
}
