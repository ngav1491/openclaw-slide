import { Cpu, Database, Network, ShieldCheck, Wrench } from 'lucide-react';
import { SlideLayout } from '../components/SlideLayout';
import { AnimatedContainer, AnimatedItem } from '../components/AnimatedText';
import { AccentBadge, ImagePanel, SlideHeader } from '../components/SlidePrimitives';
import { GlassCard } from '../components/GlassCard';
import { MetricsCard } from '../components/MetricsCard';

const pillars = [
  {
    icon: <Network size={22} />,
    title: 'Điều phối đa lớp',
    subtitle: 'Kết nối channel, runtime, provider, tool và memory thành một chuỗi xử lý có kiểm soát.',
    accent: 'cyan' as const,
  },
  {
    icon: <Wrench size={22} />,
    title: 'Hành động trong thế giới thực',
    subtitle: 'Agent không chỉ trả lời mà còn có thể gọi công cụ, API, lịch tác vụ và quy trình tự động.',
    accent: 'blue' as const,
  },
  {
    icon: <ShieldCheck size={22} />,
    title: 'Sẵn sàng cho doanh nghiệp',
    subtitle: 'RBAC, kiểm soát thực thi, human-in-the-loop và triển khai scale ngang.',
    accent: 'violet' as const,
  },
];

const signalBadges = [
  'AI Agent Orchestration',
  'Private-first',
  'Tool-driven execution',
  'Persistent memory',
];

export default function IntroSlide() {
  return (
    <SlideLayout hasAccentBar={false}>
      <AnimatedContainer className="grid h-full gap-8 xl:grid-cols-[1fr_1fr]">
        <div className="flex flex-col justify-between gap-7">
          <div>
            <AnimatedItem>
              <SlideHeader
                eyebrow="Kiến trúc kỹ thuật"
                title={<><span className="title-gradient">OpenClaw</span><br />Nền tảng điều phối AI Agent</>}
                description="OpenClaw được thiết kế để biến AI từ một lớp hỏi đáp thành một hạ tầng vận hành số: có khả năng điều phối mô hình, gọi công cụ, duy trì bộ nhớ dài hạn và thực thi theo các nguyên tắc quản trị rõ ràng."
              />
            </AnimatedItem>

            <AnimatedItem className="mt-6 flex flex-wrap gap-3">
              {signalBadges.map((badge, index) => (
                <AccentBadge key={badge} tone={index % 2 === 0 ? 'cyan' : 'violet'}>
                  {badge}
                </AccentBadge>
              ))}
            </AnimatedItem>

            <AnimatedItem className="mt-8 grid gap-4 md:grid-cols-[1.1fr_0.9fr_0.9fr]">
              <MetricsCard metric="5 lớp" label="Hệ kiến trúc" description="Từ kênh giao tiếp đến hạ tầng thực thi" accentColor="cyan" />
              <MetricsCard metric="10 bước" label="Lifecycle" description="End-to-end cho mỗi yêu cầu" accentColor="blue" />
              <MetricsCard metric="24/7" label="Operations" description="Lịch, trigger và giám sát liên tục" accentColor="violet" />
            </AnimatedItem>
          </div>

          <AnimatedItem className="grid gap-4 md:grid-cols-3">
            {pillars.map((pillar) => (
              <GlassCard
                key={pillar.title}
                title={pillar.title}
                subtitle={pillar.subtitle}
                icon={pillar.icon}
                accent={pillar.accent}
                compact
              />
            ))}
          </AnimatedItem>
        </div>

        <div className="grid gap-5 xl:grid-cols-[1fr_1fr] xl:grid-rows-[auto_1fr] xl:items-start">
          <AnimatedItem className="xl:col-span-2">
            <ImagePanel
              src="/images/title.png"
              alt="Minh họa tổng quan OpenClaw"
              caption="Từ trái sang phải: channel, runtime, memory, tool layer và các lớp kiểm soát vận hành tạo thành một hệ thống orchestration hoàn chỉnh."
              size="xl"
              fit="cover"
            />
          </AnimatedItem>

          <AnimatedItem className="xl:col-span-2 grid gap-4 md:grid-cols-[1.05fr_0.95fr_1fr]">
            <GlassCard title="Channel layer" subtitle="Telegram, Discord, REST API, webhook" icon={<Network size={20} />} accent="cyan" compact />
            <GlassCard title="Memory fabric" subtitle="SOUL.md, USER.md, MEMORY.md, session context" icon={<Database size={20} />} accent="green" compact />
            <GlassCard title="Agent runtime" subtitle="Input, context, routing, execution, output" icon={<Cpu size={20} />} accent="gold" compact />
          </AnimatedItem>
        </div>
      </AnimatedContainer>
    </SlideLayout>
  );
}
