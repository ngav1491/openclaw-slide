import { CalendarDays, FileCode2, Globe, Mail, ShieldCheck, TerminalSquare, Wrench } from 'lucide-react';
import { SlideLayout } from '../components/SlideLayout';
import { AnimatedContainer, AnimatedItem } from '../components/AnimatedText';
import { AccentBadge, BulletList, ImagePanel, SlideHeader } from '../components/SlidePrimitives';
import { GlassCard } from '../components/GlassCard';
import { MetricsCard } from '../components/MetricsCard';

const safeguards = [
  'Mọi tool call đều đi qua các bước parse, validate schema, kiểm tra RBAC và timeout trước khi thực thi.',
  'Cơ chế sandbox giúp giới hạn phạm vi tác động, giảm rủi ro khi agent thao tác file, shell hoặc API bên ngoài.',
  'Kết quả thực thi được trả về theo cấu trúc chuẩn để runtime có thể tiếp tục suy luận hoặc từ chối hành động tiếp theo.',
];

const executionStages = [
  { title: '01 · Parse request', subtitle: 'Trích xuất tool name, tham số và ngữ cảnh nhiệm vụ.', accent: 'cyan' as const },
  { title: '02 · Validate schema', subtitle: 'Kiểm tra kiểu dữ liệu, field bắt buộc và giới hạn đầu vào.', accent: 'blue' as const },
  { title: '03 · Check quyền', subtitle: 'Đối chiếu policy, vai trò và danh mục thao tác nhạy cảm.', accent: 'violet' as const },
  { title: '04 · Execute safely', subtitle: 'Chạy trong sandbox, có timeout, retry và logging.', accent: 'green' as const },
];

const toolGroups = [
  { title: 'File & dữ liệu', icon: <FileCode2 size={18} />, accent: 'cyan' as const },
  { title: 'Web / API', icon: <Globe size={18} />, accent: 'blue' as const },
  { title: 'Email / Lịch', icon: <Mail size={18} />, accent: 'gold' as const },
  { title: 'Shell / Hệ thống', icon: <TerminalSquare size={18} />, accent: 'pink' as const },
  { title: 'Automation', icon: <CalendarDays size={18} />, accent: 'green' as const },
  { title: 'Tool registry', icon: <Wrench size={18} />, accent: 'violet' as const },
];

export default function ToolSlide() {
  return (
    <SlideLayout>
      <AnimatedContainer className="grid h-full gap-7 xl:grid-cols-[0.94fr_1.06fr]">
        <div className="flex flex-col gap-6">
          <AnimatedItem>
            <SlideHeader
              eyebrow="Lớp công cụ & kiểm soát thực thi"
              title={<>Biến AI thành năng lực <span className="title-gradient">hành động có kiểm soát</span></>}
              description="Tool layer là nơi OpenClaw rời khỏi phạm vi trả lời văn bản để thực hiện tác vụ thật: thao tác file, truy cập web, gọi API, gửi email, chạy shell và kích hoạt các quy trình tự động hóa."
            />
          </AnimatedItem>

          <AnimatedItem>
            <BulletList items={safeguards} />
          </AnimatedItem>

          <AnimatedItem className="grid gap-4 md:grid-cols-[0.95fr_1.05fr]">
            <MetricsCard metric="4 gates" label="Control plane" description="Parse, schema, RBAC và sandbox trước khi chạy" accentColor="cyan" />
            <MetricsCard metric="6+ tools" label="Execution surface" description="File, web, email, lịch, shell, automation" accentColor="gold" />
          </AnimatedItem>
        </div>

        <div className="grid gap-5 xl:grid-rows-[1fr_auto]">
          <AnimatedItem>
            <ImagePanel
              src="/images/tools.png"
              alt="Minh họa vòng kiểm soát thực thi công cụ"
              caption="Một tool call chỉ được phép đi tiếp khi vượt qua được các bước chuẩn hóa đầu vào, phân quyền và kiểm tra an toàn thực thi."
              className="image-panel-compact h-full"
              fit="contain"
            />
          </AnimatedItem>

          <AnimatedItem className="grid gap-4 xl:grid-cols-[1.08fr_0.92fr]">
            <div className="glass-panel-strong rounded-[28px] p-5">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent-cyan)]">Execution loop</p>
                  <h3 className="mt-2 text-[1.45rem] font-bold text-white">Chuỗi thực thi chuẩn hóa</h3>
                </div>
                <AccentBadge tone="green">Safety first</AccentBadge>
              </div>
              <div className="grid gap-3">
                {executionStages.map((stage) => (
                  <GlassCard key={stage.title} title={stage.title} subtitle={stage.subtitle} accent={stage.accent} compact />
                ))}
              </div>
            </div>

            <div className="grid gap-4">
              <div className="glass-panel rounded-[26px] p-5">
                <div className="mb-4 flex items-center gap-3">
                  <div className="rounded-2xl bg-[var(--accent-green)]/12 p-3 text-[var(--accent-green)]">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent-green)]">Safety controls</p>
                    <h3 className="mt-1 text-lg font-bold text-white">Cơ chế bảo vệ mặc định</h3>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <AccentBadge tone="cyan">Schema validation</AccentBadge>
                  <AccentBadge tone="violet">RBAC</AccentBadge>
                  <AccentBadge tone="gold">Timeout</AccentBadge>
                  <AccentBadge tone="green">Sandbox</AccentBadge>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {toolGroups.map((tool) => (
                  <GlassCard key={tool.title} title={tool.title} icon={tool.icon} accent={tool.accent} compact className="min-h-[112px]" />
                ))}
              </div>
            </div>
          </AnimatedItem>
        </div>
      </AnimatedContainer>
    </SlideLayout>
  );
}
