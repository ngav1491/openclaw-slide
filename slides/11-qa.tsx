import { Fingerprint, ShieldCheck, UserCog, UserRoundCheck } from 'lucide-react';
import { SlideLayout } from '../components/SlideLayout';
import { AnimatedContainer, AnimatedItem } from '../components/AnimatedText';
import { AccentBadge, BulletList, ImagePanel, SlideHeader } from '../components/SlidePrimitives';
import { GlassCard } from '../components/GlassCard';
import { MetricsCard } from '../components/MetricsCard';

const governancePrinciples = [
  'Authentication và secret management đảm bảo chỉ các chủ thể hợp lệ mới có thể kích hoạt model, tool hoặc workflow tự động.',
  'RBAC giúp khoanh vùng quyền theo vai trò, hạn chế agent chạm vào những tài nguyên hoặc thao tác không được phép.',
  'Human-in-the-loop và audit logging biến mọi hành động nhạy cảm thành một quy trình có thể phê duyệt, truy vết và kiểm toán.',
];

const governanceCards = [
  { title: 'Authentication', subtitle: 'API key, token rotation, secret vault và kiểm soát danh tính truy cập.', icon: <Fingerprint size={20} />, accent: 'cyan' as const },
  { title: 'Authorization / RBAC', subtitle: 'Phân quyền theo người dùng, workspace, tool group và mức độ nhạy cảm.', icon: <UserCog size={20} />, accent: 'blue' as const },
  { title: 'Audit logging', subtitle: 'Ghi lại prompt, tool call, approval, error và hành vi vận hành quan trọng.', icon: <ShieldCheck size={20} />, accent: 'violet' as const },
  { title: 'Human-in-the-loop', subtitle: 'Thao tác nhạy cảm chỉ chạy sau khi có xác nhận từ người phụ trách.', icon: <UserRoundCheck size={20} />, accent: 'gold' as const },
];

export default function SecuritySlide() {
  return (
    <SlideLayout>
      <AnimatedContainer className="grid h-full gap-7 xl:grid-cols-[0.86fr_1.14fr]">
        <div className="flex flex-col gap-6">
          <AnimatedItem>
            <SlideHeader
              eyebrow="Bảo mật, phân quyền & kiểm soát"
              title={<>Quản trị rủi ro ngay trong <span className="title-gradient">kiến trúc agent</span></>}
              description="OpenClaw được xây dựng cho môi trường vận hành thực tế, nơi bảo mật không thể là lớp thêm vào sau cùng. Từ xác thực, phân quyền đến kiểm toán, mọi thành phần đều được thiết kế để giảm rủi ro khi agent hành động."
            />
          </AnimatedItem>

          <AnimatedItem>
            <BulletList items={governancePrinciples} />
          </AnimatedItem>

          <AnimatedItem className="grid gap-4 md:grid-cols-[1fr_1fr]">
            <MetricsCard metric="4 layers" label="Governance" description="Authentication, RBAC, audit và approval workflow" accentColor="cyan" />
            <MetricsCard metric="100% trace" label="Auditability" description="Mỗi hành động quan trọng đều có log và ngữ cảnh liên quan" accentColor="gold" />
          </AnimatedItem>
        </div>

        <div className="grid gap-5 xl:grid-rows-[1fr_auto]">
          <AnimatedItem>
            <ImagePanel
              src="/images/title.png"
              alt="Minh họa lớp bảo mật và kiểm soát vận hành"
              caption="Security và governance không đứng ngoài runtime, mà tham gia trực tiếp vào routing, tool execution và quy trình phê duyệt các thao tác nhạy cảm."
              className="h-full"
            />
          </AnimatedItem>

          <AnimatedItem className="grid gap-4 xl:grid-cols-[1fr_auto]">
            <div className="grid gap-4 md:grid-cols-2">
              {governanceCards.map((card) => (
                <GlassCard key={card.title} title={card.title} subtitle={card.subtitle} icon={card.icon} accent={card.accent} className="h-full" compact />
              ))}
            </div>

            <div className="grid min-w-[250px] gap-4">
              <div className="glass-panel rounded-[26px] p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent-green)]">Approval workflow</p>
                <h3 className="mt-2 text-lg font-bold text-white">Các thao tác nhạy cảm cần xác nhận</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  <AccentBadge tone="green">Delete file</AccentBadge>
                  <AccentBadge tone="violet">External write</AccentBadge>
                  <AccentBadge tone="gold">Production ops</AccentBadge>
                </div>
              </div>
              <div className="glass-panel rounded-[26px] p-5 text-sm leading-6 text-[var(--text-secondary)]">
                Kết hợp governance với audit trail giúp OpenClaw phù hợp hơn với các môi trường yêu cầu compliance, phân vai trách nhiệm và minh bạch quyết định của agent.
              </div>
            </div>
          </AnimatedItem>
        </div>
      </AnimatedContainer>
    </SlideLayout>
  );
}
