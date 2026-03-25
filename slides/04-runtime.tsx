import { ArrowRightLeft, Bot, CheckCircle2, FileClock, ShieldCheck, Sparkles } from 'lucide-react';
import { SlideLayout } from '../components/SlideLayout';
import { AnimatedContainer, AnimatedItem } from '../components/AnimatedText';
import { BulletList, ImagePanel, SlideHeader } from '../components/SlidePrimitives';
import { GlassCard } from '../components/GlassCard';

const flowGroups = [
  {
    title: 'Tiếp nhận & xác thực',
    subtitle: 'Nhận input, validate credentials, làm sạch dữ liệu đầu vào trước khi gọi provider.',
    icon: <ShieldCheck size={20} />,
    accent: 'cyan' as const,
  },
  {
    title: 'Tải ngữ cảnh & suy luận',
    subtitle: 'Nạp memory liên quan, xác định intent, route đến model phù hợp và xử lý tool loop khi cần.',
    icon: <Bot size={20} />,
    accent: 'blue' as const,
  },
  {
    title: 'Cập nhật & phản hồi',
    subtitle: 'Cập nhật memory, format output, ghi log và gửi phản hồi đúng định dạng cho kênh đích.',
    icon: <FileClock size={20} />,
    accent: 'violet' as const,
  },
];

const keyPoints = [
  'Các bước xác thực và kiểm tra đầu vào diễn ra sớm để tránh tiêu tốn tài nguyên model không cần thiết.',
  'Memory và tool execution không phải phần phụ, mà là một phần của runtime lifecycle chuẩn hóa.',
  'Output handler chịu trách nhiệm format phản hồi đúng với từng channel và kích hoạt follow-up actions khi cần.',
];

export default function RuntimeSlide() {
  return (
    <SlideLayout>
      <AnimatedContainer className="grid h-full gap-7 xl:grid-cols-[0.86fr_1.14fr]">
        <div className="flex flex-col gap-6">
          <AnimatedItem>
            <SlideHeader
              eyebrow="Runtime lifecycle"
              title={<>Vòng đời xử lý <span className="title-gradient">end-to-end</span></>}
              description="Mỗi yêu cầu đi qua một chuỗi xử lý có cấu trúc: tiếp nhận, xác thực, nạp context, suy luận, thực thi, cập nhật memory và trả kết quả đúng định dạng."
            />
          </AnimatedItem>

          <AnimatedItem>
            <BulletList items={keyPoints} />
          </AnimatedItem>

          <AnimatedItem className="grid gap-4">
            {flowGroups.map((group) => (
              <GlassCard key={group.title} title={group.title} subtitle={group.subtitle} icon={group.icon} accent={group.accent} compact />
            ))}
          </AnimatedItem>
        </div>

        <div className="grid gap-5 xl:grid-rows-[1fr_auto]">
          <AnimatedItem>
            <ImagePanel
              src="/images/runtime.png"
              alt="Sơ đồ vòng đời xử lý request của OpenClaw"
              caption="Lifecycle 10 bước giúp OpenClaw vừa tối ưu chất lượng phản hồi vừa duy trì được khả năng kiểm soát khi tool execution và memory update cùng xảy ra trong một phiên xử lý."
              className="h-full min-h-[390px]"
            />
          </AnimatedItem>

          <AnimatedItem className="grid gap-4 md:grid-cols-3">
            <GlassCard title="10 bước chuẩn" subtitle="Receive → Validate → Load context → Route → Execute → Respond" icon={<ArrowRightLeft size={20} />} accent="cyan" compact />
            <GlassCard title="Tool loop có kiểm soát" subtitle="Chỉ chạy khi schema, quyền và timeout hợp lệ." icon={<CheckCircle2 size={20} />} accent="green" compact />
            <GlassCard title="Mục tiêu cuối" subtitle="Giảm rủi ro vận hành nhưng vẫn đảm bảo độ linh hoạt của agent." icon={<Sparkles size={20} />} accent="gold" compact />
          </AnimatedItem>
        </div>
      </AnimatedContainer>
    </SlideLayout>
  );
}
