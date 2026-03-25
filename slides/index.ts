import type { ComponentType } from 'react';
import IntroSlide from './01-intro';
import OverviewSlide from './02-overview';
import ArchitectureSlide from './03-architecture';
import RuntimeSlide from './04-runtime';
import ProviderRouterSlide from './05-router';
import MemorySlide from './06-memory';
import ToolSlide from './07-tools';
import ScheduleSlide from './08-schedule';
import DeploymentSlide from './09-deployment';
import ApiChannelsSlide from './10-summary';
import SecuritySlide from './11-qa';
import PerformanceSlide from './11-performance';
import ClosingSlide from './12-qa';

export interface SlideMeta {
  id: string;
  label: string;
  component: ComponentType;
}

export const slideManifest: SlideMeta[] = [
  { id: 'intro', label: 'Mở đầu', component: IntroSlide },
  { id: 'overview', label: 'Lộ trình trình bày', component: OverviewSlide },
  { id: 'architecture', label: 'Kiến trúc nhiều lớp', component: ArchitectureSlide },
  { id: 'runtime', label: 'Vòng đời xử lý', component: RuntimeSlide },
  { id: 'provider-router', label: 'Bộ định tuyến mô hình', component: ProviderRouterSlide },
  { id: 'memory', label: 'Hệ thống bộ nhớ lai', component: MemorySlide },
  { id: 'tools', label: 'Lớp công cụ', component: ToolSlide },
  { id: 'schedule', label: 'Lịch & đa agent', component: ScheduleSlide },
  { id: 'api-channels', label: 'API & kênh giao tiếp', component: ApiChannelsSlide },
  { id: 'security', label: 'Bảo mật & governance', component: SecuritySlide },
  { id: 'deployment', label: 'Triển khai & vận hành', component: DeploymentSlide },
  { id: 'performance', label: 'Hiệu năng & chi phí', component: PerformanceSlide },
  { id: 'closing', label: 'Tổng kết & Q&A', component: ClosingSlide },
];
