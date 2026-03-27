import { Activity, Database, HardDrive, Layers3, Server, ShieldCheck, Users } from 'lucide-react';
import { SlideLayout } from '../components/SlideLayout';
import { AnimatedContainer, AnimatedItem } from '../components/AnimatedText';
import { AccentBadge, BulletList, ImagePanel, SlideHeader } from '../components/SlidePrimitives';
import { GlassCard } from '../components/GlassCard';
import { MetricsCard } from '../components/MetricsCard';

const deploymentPrinciples = [
  'Các instance OpenClaw được thiết kế stateless để có thể scale ngang nhanh theo tải thực tế.',
  'Dữ liệu dùng chung được đưa về PostgreSQL, Redis và object storage để đảm bảo tính nhất quán giữa nhiều node.',
  'Monitoring, backup, disaster recovery và cơ chế approval giúp hệ thống sẵn sàng cho môi trường doanh nghiệp.',
];

const sharedServices = [
  { title: 'PostgreSQL', subtitle: 'Session, metadata, audit trail và cấu hình hệ thống.', icon: <Database size={20} />, accent: 'cyan' as const },
  { title: 'Redis / Queue', subtitle: 'Cache, pub-sub, hàng đợi công việc và tăng tốc phản hồi.', icon: <HardDrive size={20} />, accent: 'blue' as const },
  { title: 'S3 / MinIO', subtitle: 'Lưu trữ file, artifact và tài nguyên dùng chung giữa các node.', icon: <Layers3 size={20} />, accent: 'green' as const },
];

const operations = [
  { title: 'Human-in-the-loop', subtitle: 'Phê duyệt thao tác nhạy cảm trước khi thực thi.', icon: <Users size={18} />, accent: 'violet' as const },
  { title: 'Security & RBAC', subtitle: 'Secret management, rotation token và phân quyền chi tiết.', icon: <ShieldCheck size={18} />, accent: 'gold' as const },
  { title: 'High availability', subtitle: 'Health check, auto-scale và chiến lược dự phòng đa node.', icon: <Activity size={18} />, accent: 'green' as const },
];

export default function DeploymentSlide() {
  return (
    <SlideLayout>
      <AnimatedContainer className="grid h-full gap-7 xl:grid-cols-[0.96fr_1.04fr]">
        <div className="flex flex-col gap-6">
          <AnimatedItem>
            <SlideHeader
              eyebrow="Triển khai & vận hành"
              title={<>Kiến trúc triển khai ưu tiên <span className="title-gradient">khả năng mở rộng và ổn định</span></>}
              description="OpenClaw được tổ chức theo mô hình scale ngang với load balancer, nhiều instance không trạng thái và các dịch vụ dùng chung để duy trì phiên, cache, file artifact và dữ liệu vận hành."
            />
          </AnimatedItem>

          <AnimatedItem>
            <BulletList items={deploymentPrinciples} />
          </AnimatedItem>

          <AnimatedItem className="grid gap-4 md:grid-cols-[1.08fr_0.92fr]">
            <MetricsCard metric="Stateless" label="Runtime instances" description="Triển khai linh hoạt trên cloud, on-premise hoặc hybrid" accentColor="cyan" />
            <MetricsCard metric="3 services" label="Shared core" description="DB, cache và object storage cho toàn cụm" accentColor="green" />
          </AnimatedItem>
        </div>

        <div className="grid gap-5 xl:grid-rows-[1fr_auto]">
          <AnimatedItem>
            <ImagePanel
              src="/images/deploy.png"
              alt="Minh họa kiến trúc triển khai OpenClaw"
              caption="Load balancer điều phối lưu lượng đến nhiều instance OpenClaw, trong khi dữ liệu được tập trung về các dịch vụ dùng chung để hỗ trợ scale ngang và tính sẵn sàng cao."
              className="image-panel-medium h-full"
              fit="contain"
            />
          </AnimatedItem>

          <AnimatedItem className="grid gap-4 xl:grid-cols-[1.06fr_0.94fr]">
            <div className="glass-panel-strong rounded-[28px] p-5">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent-blue)]">Deployment stack</p>
                  <h3 className="mt-2 text-[1.4rem] font-bold text-white">Chuỗi hạ tầng triển khai</h3>
                </div>
                <AccentBadge tone="cyan">Scale-ready</AccentBadge>
              </div>
              <div className="grid gap-3 md:grid-cols-3 xl:grid-cols-1">
                <GlassCard title="Load Balancer" subtitle="Phân phối traffic, health check và cân bằng tải đầu vào." icon={<Activity size={20} />} accent="cyan" compact />
                <GlassCard title="OpenClaw Instances" subtitle="Các node stateless có thể mở rộng theo lưu lượng hoặc workload." icon={<Server size={20} />} accent="blue" compact />
                <GlassCard title="Shared Services" subtitle="Duy trì session, cache, artifact và dữ liệu audit tập trung." icon={<Database size={20} />} accent="green" compact />
              </div>
            </div>

            <div className="grid gap-4">
              <div className="grid gap-3 sm:grid-cols-3 xl:grid-cols-1">
                {sharedServices.map((service) => (
                  <GlassCard key={service.title} title={service.title} subtitle={service.subtitle} icon={service.icon} accent={service.accent} compact />
                ))}
              </div>
              <div className="grid gap-3 sm:grid-cols-3 xl:grid-cols-1">
                {operations.map((item) => (
                  <GlassCard key={item.title} title={item.title} subtitle={item.subtitle} icon={item.icon} accent={item.accent} compact />
                ))}
              </div>
            </div>
          </AnimatedItem>
        </div>
      </AnimatedContainer>
    </SlideLayout>
  );
}
