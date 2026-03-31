import { MessagesSquare, RadioTower, Route, Webhook } from 'lucide-react';
import { SlideLayout } from '../components/SlideLayout';
import { AnimatedContainer, AnimatedItem } from '../components/AnimatedText';
import { AccentBadge, BulletList, ImagePanel, SlideHeader } from '../components/SlidePrimitives';
import { GlassCard } from '../components/GlassCard';
import { MetricsCard } from '../components/MetricsCard';

const communicationRules = [
  'OpenClaw hỗ trợ nhiều kênh giao tiếp đồng thời: bot chat, REST API, webhook và streaming để phục vụ cả người dùng cuối lẫn hệ thống nghiệp vụ.',
  'Output handler chuẩn hóa phản hồi theo từng kênh, giúp cùng một runtime có thể phục vụ UI, automation service và integration partner.',
  'Mô hình API-first giúp dễ tích hợp với cổng nội bộ, hệ thống vận hành, dashboard hoặc các nền tảng chat bên ngoài.',
];

const channelCards = [
  { title: 'REST API', subtitle: 'Đầu vào chuẩn cho ứng dụng web, mobile và backend tích hợp.', icon: <Route size={20} />, accent: 'cyan' as const },
  { title: 'SSE / Streaming', subtitle: 'Trả token theo thời gian thực cho trải nghiệm hội thoại mượt hơn.', icon: <RadioTower size={20} />, accent: 'blue' as const },
  { title: 'Webhook', subtitle: 'Kích hoạt workflow khi có sự kiện nghiệp vụ hoặc dữ liệu mới.', icon: <Webhook size={20} />, accent: 'violet' as const },
  { title: 'Chat channels', subtitle: 'Telegram, Discord, WhatsApp hoặc các bot nội bộ khác.', icon: <MessagesSquare size={20} />, accent: 'green' as const },
];

const channelBadges = ['API-first', 'Streaming-ready', 'Webhook automation', 'Omni-channel'];

export default function ApiChannelsSlide() {
  return (
    <SlideLayout>
      <AnimatedContainer className="grid h-full gap-7 xl:grid-cols-[0.88fr_1.12fr]">
        <div className="flex flex-col gap-6">
          <AnimatedItem>
            <SlideHeader
              eyebrow="API & kênh giao tiếp"
              title={<>Kết nối OpenClaw với <span className="title-gradient">mọi điểm chạm vận hành</span></>}
              description="Không gian giao tiếp của OpenClaw không giới hạn trong một UI duy nhất. Runtime có thể phục vụ cả người dùng cuối, hệ thống backend, bot chat và những pipeline tích hợp dựa trên sự kiện."
            />
          </AnimatedItem>

          <AnimatedItem>
            <BulletList items={communicationRules} />
          </AnimatedItem>

          <AnimatedItem className="flex flex-wrap gap-3">
            {channelBadges.map((badge, index) => (
              <AccentBadge key={badge} tone={index % 2 === 0 ? 'cyan' : 'violet'}>
                {badge}
              </AccentBadge>
            ))}
          </AnimatedItem>
        </div>

        <div className="grid gap-5 xl:grid-rows-[1fr_auto]">
          <AnimatedItem>
            <ImagePanel
              src="/images/agenda.png"
              alt="Minh họa các kênh giao tiếp và tích hợp OpenClaw"
              caption="Một runtime có thể đồng thời phục vụ UI người dùng, webhook nghiệp vụ, REST integration và các bot channel, trong khi vẫn dùng chung cùng policy và memory."
              className="h-full min-h-[390px]"
            />
          </AnimatedItem>

          <AnimatedItem className="grid gap-4 xl:grid-cols-[1fr_auto]">
            <div className="grid gap-4 md:grid-cols-2">
              {channelCards.map((channel) => (
                <GlassCard key={channel.title} title={channel.title} subtitle={channel.subtitle} icon={channel.icon} accent={channel.accent} className="h-full" compact />
              ))}
            </div>

            <div className="grid min-w-[240px] gap-4 sm:grid-cols-2 xl:grid-cols-1">
              <MetricsCard metric="4" label="Kênh tích hợp chính" description="API, streaming, webhook và bot channels" accentColor="cyan" />
              <MetricsCard metric="1" label="Runtime hợp nhất" description="Dùng chung memory, routing và governance cho mọi kênh" accentColor="blue" />
            </div>
          </AnimatedItem>
        </div>
      </AnimatedContainer>
    </SlideLayout>
  );
}
