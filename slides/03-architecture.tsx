import { Cpu, Database, Network, ShieldCheck } from 'lucide-react';
import { SlideLayout } from '../components/SlideLayout';
import { AnimatedContainer, AnimatedItem } from '../components/AnimatedText';
import { BulletList, ImagePanel, SlideHeader } from '../components/SlidePrimitives';
import { GlassCard } from '../components/GlassCard';
import { MetricsCard } from '../components/MetricsCard';

const highlights = [
  'Model chỉ là một thành phần trong chuỗi xử lý; giá trị thật đến từ orchestration giữa channel, provider, tool, memory và governance.',
  'Kiến trúc nhiều lớp giúp OpenClaw dễ mở rộng, dễ quan sát, dễ kiểm soát rủi ro và phù hợp với doanh nghiệp.',
  'Tách riêng runtime, tool layer và memory layer giúp chuẩn hóa hợp đồng dữ liệu giữa các thành phần.',
];

const layers = [
  { title: 'Channel Layer', subtitle: 'Telegram, Discord, REST API, webhook', icon: <Network size={20} />, accent: 'cyan' as const },
  { title: 'Agent Runtime', subtitle: 'Input, context, routing, output handler', icon: <Cpu size={20} />, accent: 'blue' as const },
  { title: 'Tool & Memory', subtitle: 'Tool executor, memory manager, vector retrieval', icon: <Database size={20} />, accent: 'green' as const },
  { title: 'Governance', subtitle: 'Security, approval, audit logging, observability', icon: <ShieldCheck size={20} />, accent: 'violet' as const },
];

export default function ArchitectureSlide() {
  return (
    <SlideLayout>
      <AnimatedContainer className="grid h-full gap-7 xl:grid-cols-[0.8fr_1.2fr]">
        <div className="flex flex-col gap-6">
          <AnimatedItem>
            <SlideHeader
              eyebrow="Kiến trúc tổng thể nhiều lớp"
              title={<>OpenClaw không chỉ là <span className="title-gradient">một lớp gọi LLM</span></>}
              description="Theo tài liệu kỹ thuật, OpenClaw được thiết kế như một nền tảng AI Agent Orchestration nơi từng lớp có vai trò rõ ràng nhưng liên kết chặt chẽ trong cùng một vòng đời xử lý."
            />
          </AnimatedItem>

          <AnimatedItem>
            <BulletList items={highlights} />
          </AnimatedItem>

          <AnimatedItem className="grid gap-4 md:grid-cols-2">
            {layers.map((layer) => (
              <GlassCard
                key={layer.title}
                title={layer.title}
                subtitle={layer.subtitle}
                icon={layer.icon}
                accent={layer.accent}
                compact
              />
            ))}
          </AnimatedItem>
        </div>

        <div className="grid gap-5 xl:grid-rows-[1fr_auto]">
          <AnimatedItem>
            <ImagePanel
              src="/images/arch.png"
              alt="Sơ đồ kiến trúc nhiều lớp của OpenClaw"
              caption="Các lớp kiến trúc được phân tách để tối ưu khả năng mở rộng, khả năng quan sát và năng lực quản trị trong môi trường vận hành thực tế."
              className="h-full"
            />
          </AnimatedItem>

          <AnimatedItem className="grid gap-4 md:grid-cols-[0.9fr_1fr_1.1fr]">
            <MetricsCard metric="5 lớp" label="Lõi hệ thống" description="Channel, runtime, provider, tool, memory" accentColor="cyan" />
            <MetricsCard metric="3 module" label="Runtime" description="Input processor, context manager, output handler" accentColor="blue" />
            <MetricsCard metric="1 mục tiêu" label="Outcome" description="Biến AI thành năng lực thực thi có thể kiểm soát" accentColor="gold" />
          </AnimatedItem>
        </div>
      </AnimatedContainer>
    </SlideLayout>
  );
}
