import { Activity, Database, Layers, ShieldCheck, TimerReset, Wrench } from 'lucide-react';
import { SlideLayout } from '../components/SlideLayout';
import { AnimatedContainer, AnimatedItem } from '../components/AnimatedText';
import { SlideHeader } from '../components/SlidePrimitives';
import { GlassCard } from '../components/GlassCard';

const roadmap = [
  {
    icon: <Layers size={22} />,
    title: 'Tổng quan hệ thống',
    desc: 'Vì sao OpenClaw không chỉ là lớp gọi LLM mà là một nền tảng orchestration hoàn chỉnh.',
    accent: 'cyan' as const,
  },
  {
    icon: <Activity size={22} />,
    title: 'Runtime lifecycle',
    desc: 'Luồng xử lý từ tiếp nhận yêu cầu đến phản hồi cuối cùng qua các bước có kiểm soát.',
    accent: 'blue' as const,
  },
  {
    icon: <Database size={22} />,
    title: 'Bộ nhớ lai',
    desc: 'Kết hợp file-based memory, session context, vector search và cache để duy trì ngữ cảnh.',
    accent: 'green' as const,
  },
  {
    icon: <Wrench size={22} />,
    title: 'Tool layer',
    desc: 'Biến agent thành lực lượng lao động số có thể thao tác file, web, email, shell và API.',
    accent: 'gold' as const,
  },
  {
    icon: <TimerReset size={22} />,
    title: 'Schedule & multi-agent',
    desc: 'Tự động hóa theo lịch và điều phối nhiều agent chuyên trách cho các pipeline phức tạp.',
    accent: 'violet' as const,
  },
  {
    icon: <ShieldCheck size={22} />,
    title: 'Triển khai & governance',
    desc: 'Scale ngang, bảo mật, RBAC, audit logging và human-in-the-loop cho môi trường doanh nghiệp.',
    accent: 'pink' as const,
  },
];

export default function OverviewSlide() {
  return (
    <SlideLayout>
      <AnimatedContainer className="flex h-full flex-col gap-8">
        <AnimatedItem>
          <SlideHeader
            eyebrow="Lộ trình trình bày"
            title={<>Bộ slide được tổ chức như một <span className="title-gradient">câu chuyện kiến trúc</span></>}
            description="Mục tiêu của phần trình bày là đi từ bức tranh tổng thể đến các cơ chế tạo nên sức mạnh thật sự của OpenClaw: điều phối model, memory, tool execution, schedule automation và governance."
            align="center"
            className="mx-auto"
          />
        </AnimatedItem>

        <div className="grid flex-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {roadmap.map((item, index) => (
            <AnimatedItem key={item.title} className="h-full">
              <GlassCard
                title={`${index + 1}. ${item.title}`}
                subtitle={item.desc}
                icon={item.icon}
                accent={item.accent}
                className="h-full"
              />
            </AnimatedItem>
          ))}
        </div>
      </AnimatedContainer>
    </SlideLayout>
  );
}
