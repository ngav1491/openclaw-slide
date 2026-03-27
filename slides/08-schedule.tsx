import { BrainCircuit, CalendarClock, PenTool, Search } from 'lucide-react';
import { SlideLayout } from '../components/SlideLayout';
import { AnimatedContainer, AnimatedItem } from '../components/AnimatedText';
import { AccentBadge, BulletList, ImagePanel, SlideHeader } from '../components/SlidePrimitives';
import { GlassCard } from '../components/GlassCard';
import { MetricsCard } from '../components/MetricsCard';

const orchestrations = [
  'Schedule engine cho phép kích hoạt agent theo CRON, heartbeat hoặc event từ hệ thống bên ngoài.',
  'Kiến trúc multi-agent tách nhiệm vụ thành các vai trò chuyên trách như research, analysis và writing để tăng chất lượng đầu ra.',
  'Orchestrator chịu trách nhiệm phân phối ngữ cảnh, đồng bộ trạng thái và hợp nhất kết quả cuối cho pipeline nhiều bước.',
];

const triggerModes = [
  { title: 'CRON', subtitle: 'Tự động chạy báo cáo, tổng hợp hoặc kiểm tra định kỳ.', accent: 'cyan' as const },
  { title: 'BEAT', subtitle: 'Heartbeat, monitoring và các tác vụ giữ nhịp vận hành.', accent: 'blue' as const },
  { title: 'EVENT', subtitle: 'Kích hoạt workflow khi có webhook, file mới hoặc tín hiệu nghiệp vụ.', accent: 'violet' as const },
];

const agentRoles = [
  { title: 'Research Agent', subtitle: 'Thu thập dữ liệu, tài liệu và tín hiệu đầu vào.', icon: <Search size={20} />, accent: 'cyan' as const },
  { title: 'Analysis Agent', subtitle: 'Phân tích, đối chiếu và xây dựng insight có cấu trúc.', icon: <BrainCircuit size={20} />, accent: 'blue' as const },
  { title: 'Writing Agent', subtitle: 'Tạo báo cáo, email, brief hoặc tài liệu trình bày.', icon: <PenTool size={20} />, accent: 'gold' as const },
];

export default function ScheduleSlide() {
  return (
    <SlideLayout>
      <AnimatedContainer className="grid h-full gap-7 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="flex flex-col gap-6">
          <AnimatedItem>
            <SlideHeader
              eyebrow="Tự động hóa theo lịch & đa agent"
              title={<>AI không chỉ phản hồi, mà còn có thể <span className="title-gradient">chủ động vận hành</span></>}
              description="OpenClaw hỗ trợ cả hai chiều: phản hồi tức thời theo yêu cầu và kích hoạt pipeline chủ động theo lịch hoặc sự kiện. Đây là nền tảng để xây dựng các workflow vận hành liên tục cho doanh nghiệp."
            />
          </AnimatedItem>

          <AnimatedItem>
            <BulletList items={orchestrations} />
          </AnimatedItem>

          <AnimatedItem className="grid gap-4 md:grid-cols-[1fr_1fr]">
            <MetricsCard metric="3 modes" label="Trigger types" description="CRON, BEAT và EVENT cho các workflow tự động" accentColor="cyan" />
            <MetricsCard metric="N roles" label="Specialists" description="Tăng chất lượng bằng cách chia vai trò theo nhiệm vụ" accentColor="violet" />
          </AnimatedItem>
        </div>

        <div className="grid gap-5 xl:grid-rows-[1fr_auto]">
          <AnimatedItem>
            <ImagePanel
              src="/images/schedule.png"
              alt="Minh họa schedule engine và multi-agent orchestration"
              caption="Orchestrator đóng vai trò trung tâm, nhận trigger, điều phối các agent chuyên trách và tổng hợp đầu ra cuối cùng."
              className="image-panel-compact h-full"
              fit="contain"
            />
          </AnimatedItem>

          <AnimatedItem className="grid gap-4 xl:grid-cols-[0.84fr_1.16fr]">
            <div className="glass-panel rounded-[26px] p-5">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-2xl bg-[var(--accent-cyan)]/12 p-3 text-[var(--accent-cyan)]">
                  <CalendarClock size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent-cyan)]">Schedule engine</p>
                  <h3 className="mt-1 text-lg font-bold text-white">Cơ chế kích hoạt</h3>
                </div>
              </div>
              <div className="grid gap-3">
                {triggerModes.map((trigger) => (
                  <GlassCard key={trigger.title} title={trigger.title} subtitle={trigger.subtitle} accent={trigger.accent} compact />
                ))}
              </div>
            </div>

            <div className="glass-panel-strong rounded-[28px] p-5">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent-violet)]">Multi-agent</p>
                  <h3 className="mt-2 text-[1.4rem] font-bold text-white">Phân vai để tăng chiều sâu</h3>
                </div>
                <AccentBadge tone="blue">Pub/Sub orchestration</AccentBadge>
              </div>
              <div className="grid gap-3 md:grid-cols-3 xl:grid-cols-1">
                {agentRoles.map((agent) => (
                  <GlassCard key={agent.title} title={agent.title} subtitle={agent.subtitle} icon={agent.icon} accent={agent.accent} compact />
                ))}
              </div>
              <div className="mt-4 rounded-[22px] border border-white/8 bg-white/4 px-4 py-3 text-sm leading-6 text-[var(--text-secondary)]">
                Orchestrator theo dõi trạng thái từng agent, kiểm soát retry, hợp nhất kết quả và chuyển đầu ra tới kênh hoặc hệ thống đích.
              </div>
            </div>
          </AnimatedItem>
        </div>
      </AnimatedContainer>
    </SlideLayout>
  );
}
