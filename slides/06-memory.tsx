import { BookOpen, Brain, Clock3, Database, Layers3, UserCircle2 } from 'lucide-react';
import { SlideLayout } from '../components/SlideLayout';
import { AnimatedContainer, AnimatedItem } from '../components/AnimatedText';
import { BulletList, ImagePanel, SlideHeader } from '../components/SlidePrimitives';
import { GlassCard } from '../components/GlassCard';

const memoryCards = [
  {
    title: 'SOUL.md',
    subtitle: 'Định danh, nguyên tắc hành xử, giới hạn và phong cách giao tiếp của agent.',
    icon: <Brain size={20} />,
    accent: 'cyan' as const,
  },
  {
    title: 'USER.md',
    subtitle: 'Bối cảnh người dùng, yêu cầu doanh nghiệp, chuẩn đội nhóm và ưu tiên hiện tại.',
    icon: <UserCircle2 size={20} />,
    accent: 'gold' as const,
  },
  {
    title: 'MEMORY.md',
    subtitle: 'Tri thức tích lũy, pattern đã học, quyết định gần đây và insight cần duy trì lâu dài.',
    icon: <BookOpen size={20} />,
    accent: 'green' as const,
  },
];

const memoryFlow = [
  'Session history giúp duy trì tính liên tục ngắn hạn trong hội thoại hoặc phiên thao tác.',
  'Vector search truy xuất các ngữ cảnh có liên quan nhất để đưa vào prompt ở đúng thời điểm.',
  'Cache layer giúp tăng tốc các truy vấn hay gặp và giảm chi phí truy xuất lặp lại.',
];

export default function MemorySlide() {
  return (
    <SlideLayout>
      <AnimatedContainer className="grid h-full gap-7 xl:grid-cols-[1fr_1fr] xl:grid-rows-[auto_1fr] xl:items-start">
        <div className="flex flex-col gap-6 xl:col-span-2">
          <AnimatedItem>
            <SlideHeader
              eyebrow="Hệ thống bộ nhớ lai"
              title={<>Context được duy trì như một <span className="title-gradient">tài sản dài hạn</span></>}
              description="Điểm khác biệt quan trọng của OpenClaw là xem memory như một hệ thống kiến trúc độc lập: có cấu trúc file rõ ràng, có cơ chế cập nhật, có khả năng truy xuất và có chiến lược đồng bộ với session hiện tại."
            />
          </AnimatedItem>
        </div>

        <div className="flex flex-col gap-4">
          <AnimatedItem>
            <ImagePanel
              src="/images/memory.png"
              alt="Minh họa hybrid memory architecture"
              caption="OpenClaw kết hợp file-based persistent memory, session context, vector retrieval và cache để duy trì ngữ cảnh vừa sâu vừa linh hoạt."
              size="lg"
              fit="cover"
            />
          </AnimatedItem>

          <AnimatedItem className="grid gap-4 md:grid-cols-[1fr_1fr_1fr]">
            <GlassCard title="Session" subtitle="Ngữ cảnh ngắn hạn trong phiên" icon={<Clock3 size={20} />} accent="blue" compact />
            <GlassCard title="Vector store" subtitle="Semantic retrieval top-k" icon={<Layers3 size={20} />} accent="violet" compact />
            <GlassCard title="Cache layer" subtitle="Tăng tốc truy xuất và giảm lặp lại" icon={<Database size={20} />} accent="green" compact />
          </AnimatedItem>
        </div>

        <div className="flex flex-col gap-4">
          <AnimatedItem>
            <BulletList items={memoryFlow} />
          </AnimatedItem>

          <AnimatedItem className="grid gap-4">
            {memoryCards.map((item) => (
              <GlassCard key={item.title} title={item.title} subtitle={item.subtitle} icon={item.icon} accent={item.accent} compact />
            ))}
          </AnimatedItem>
        </div>
      </AnimatedContainer>
    </SlideLayout>
  );
}
