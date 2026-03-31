import { Cpu, Database, Network, ShieldCheck, Wrench } from 'lucide-react';
import type { Slide1BlockId } from './types';

export const slide1CardIcons = {
  'pillar-orchestration': <Network size={22} />,
  'pillar-real-world-action': <Wrench size={22} />,
  'pillar-enterprise-ready': <ShieldCheck size={22} />,
  'mini-channel-layer': <Network size={20} />,
  'mini-memory-fabric': <Database size={20} />,
  'mini-agent-runtime': <Cpu size={20} />,
} as const;

export const slide1CardContent = {
  'pillar-orchestration': {
    title: 'Điều phối đa lớp',
    subtitle: 'Kết nối channel, runtime, provider, tool và memory thành một chuỗi xử lý có kiểm soát.',
    accent: 'cyan' as const,
  },
  'pillar-real-world-action': {
    title: 'Hành động trong thế giới thực',
    subtitle: 'Agent không chỉ trả lời mà còn có thể gọi công cụ, API, lịch tác vụ và quy trình tự động.',
    accent: 'blue' as const,
  },
  'pillar-enterprise-ready': {
    title: 'Sẵn sàng cho doanh nghiệp',
    subtitle: 'RBAC, kiểm soát thực thi, human-in-the-loop và triển khai scale ngang.',
    accent: 'violet' as const,
  },
  'mini-channel-layer': {
    title: 'Channel layer',
    subtitle: 'Telegram, Discord, REST API, webhook',
    accent: 'cyan' as const,
  },
  'mini-memory-fabric': {
    title: 'Memory fabric',
    subtitle: 'SOUL.md, USER.md, MEMORY.md, session context',
    accent: 'green' as const,
  },
  'mini-agent-runtime': {
    title: 'Agent runtime',
    subtitle: 'Input, context, routing, execution, output',
    accent: 'gold' as const,
  },
} as const;

export const slide1MetricContent = {
  'metric-architecture': { metric: '5 lớp', label: 'Hệ kiến trúc', description: 'Từ kênh giao tiếp đến hạ tầng thực thi', accentColor: 'cyan' as const },
  'metric-lifecycle': { metric: '10 bước', label: 'Lifecycle', description: 'End-to-end cho mỗi yêu cầu', accentColor: 'blue' as const },
  'metric-operations': { metric: '24/7', label: 'Operations', description: 'Lịch, trigger và giám sát liên tục', accentColor: 'violet' as const },
} as const;

export const slide1BadgeContent = {
  'badge-ai-agent-orchestration': { text: 'AI Agent Orchestration', tone: 'cyan' as const },
  'badge-private-first': { text: 'Private-first', tone: 'violet' as const },
  'badge-tool-driven-execution': { text: 'Tool-driven execution', tone: 'cyan' as const },
  'badge-persistent-memory': { text: 'Persistent memory', tone: 'violet' as const },
} as const;

export const slide1DefaultContent: Record<Slide1BlockId, Record<string, string>> = {
  eyebrow: { text: 'Kiến trúc kỹ thuật' },
  'hero-title': { text: 'OpenClaw\nNền tảng điều phối AI Agent' },
  'hero-description': { text: 'OpenClaw được thiết kế để biến AI từ một lớp hỏi đáp thành một hạ tầng vận hành số: có khả năng điều phối mô hình, gọi công cụ, duy trì bộ nhớ dài hạn và thực thi theo các nguyên tắc quản trị rõ ràng.' },
  'badge-ai-agent-orchestration': { text: 'AI Agent Orchestration' },
  'badge-private-first': { text: 'Private-first' },
  'badge-tool-driven-execution': { text: 'Tool-driven execution' },
  'badge-persistent-memory': { text: 'Persistent memory' },
  'metric-architecture': { metric: '5 lớp', label: 'Hệ kiến trúc', description: 'Từ kênh giao tiếp đến hạ tầng thực thi' },
  'metric-lifecycle': { metric: '10 bước', label: 'Lifecycle', description: 'End-to-end cho mỗi yêu cầu' },
  'metric-operations': { metric: '24/7', label: 'Operations', description: 'Lịch, trigger và giám sát liên tục' },
  'image-panel': {},
  'pillar-orchestration': { title: 'Điều phối đa lớp', subtitle: 'Kết nối channel, runtime, provider, tool và memory thành một chuỗi xử lý có kiểm soát.' },
  'pillar-real-world-action': { title: 'Hành động trong thế giới thực', subtitle: 'Agent không chỉ trả lời mà còn có thể gọi công cụ, API, lịch tác vụ và quy trình tự động.' },
  'pillar-enterprise-ready': { title: 'Sẵn sàng cho doanh nghiệp', subtitle: 'RBAC, kiểm soát thực thi, human-in-the-loop và triển khai scale ngang.' },
  'mini-channel-layer': { title: 'Channel layer', subtitle: 'Telegram, Discord, REST API, webhook' },
  'mini-memory-fabric': { title: 'Memory fabric', subtitle: 'SOUL.md, USER.md, MEMORY.md, session context' },
  'mini-agent-runtime': { title: 'Agent runtime', subtitle: 'Input, context, routing, execution, output' },
};
