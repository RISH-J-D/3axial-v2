import type { SampleDrawing, TeamMember, JobOpening } from '../types';

export type HeadingCase = 'uppercase' | 'capitalize' | 'none';
export type CardDensity = 'compact' | 'standard' | 'spacious';
export type CardShadow = 'none' | 'subtle' | 'elevated';
export type CardStripe = 'top' | 'left' | 'none';
export type GridColumns = 2 | 3 | 4;
export type SectionSpacing = 'compact' | 'normal' | 'wide';
export type PhoneLayout = 'stack' | 'grid-2' | 'scroll';
export type PhoneOrientation = 'auto' | 'portrait' | 'landscape';
export type PhoneHeaderMode = 'compact' | 'full' | 'minimal';

export interface CmsDesignTokens {
  primaryBlue: string;
  accentOrange: string;
  brandGreen: string;
  inkNavy: string;
  pageBg: string;
  cardBg: string;
  cardBorder: string;
  displayFont: string;
  bodyFont: string;
  monoFont: string;
  headingCase: HeadingCase;
  fontScalePercent: number;
  lineHeight: number;
  cardRadiusPx: number;
  cardPadding: CardDensity;
  cardBorderWidthPx: number;
  cardShadow: CardShadow;
  cardAccentStripe: CardStripe;
  desktopGridCols: GridColumns;
  sectionSpacing: SectionSpacing;
  cardAnimationSpeed: number;
  animationSeconds: number;
  autoSlideSeconds: number;
  centerOddCards: boolean;
  showBackdropTexture: boolean;
  backdropImage: string;
  backdropOpacity: number;
}

export interface CmsPhoneUiConfig {
  phoneLayout: PhoneLayout;
  phoneOrientation: PhoneOrientation;
  phoneHeaderMode: PhoneHeaderMode;
  mobileFontScalePercent: number;
  mobileCompactCards: boolean;
  hideHeroTickerOnPhone: boolean;
  stickyMobileCta: boolean;
}

export interface CmsNavItem {
  id: string;
  label: string;
  visible: boolean;
}

export interface CmsHeroStat {
  id: string;
  tag: string;
  value: string;
  label: string;
  color: string;
}

export interface CmsOfficeLocation {
  id: string;
  title: string;
  address: string;
  mapUrl: string;
  accentColor: string;
  tag?: string;
}

export interface CmsTestimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
}

export interface CmsPillar {
  id: string;
  badge: string;
  chip: string;
  title: string;
  description: string;
  bullets: string[];
  footerLabel: string;
  footerValue: string;
  color: string;
}

export interface CmsHomeServiceCard {
  id: string;
  num: string;
  title: string;
  desc: string;
  tag: string;
  accentColor: string;
  standards: string;
  detailedScope: string[];
  deliverables: string[];
  software: string;
}

export interface CmsWhyReason {
  id: string;
  num: string;
  title: string;
  desc: string;
  metric: string;
  accentColor: string;
  tag: string;
  iconName: 'shield' | 'clock' | 'network' | 'trending' | 'headset' | 'users';
  points: string[];
}

export interface CmsSoftwarePartner {
  id: string;
  name: string;
  image: string;
}

export interface CmsSectorCard {
  id: string;
  num: string;
  name: string;
  desc: string;
  image: string;
  tag: string;
}

export interface CmsServiceDetailItem {
  id: string;
  num: string;
  title: string;
  tag: string;
  headline: string;
  paragraphs: string[];
  compliance: string;
  deliverables: string[];
  image: string;
  color: string;
  badge: string;
}

export interface CmsQualityTier {
  id: string;
  tier: string;
  title: string;
  desc: string;
  highlight: string;
  color: string;
}

export interface CmsProjectStackItem {
  id: string;
  num: string;
  tabLabel: string;
  title: string;
  shortTitle: string;
  sector: string;
  tags: string[];
  description: string;
  tonnage: string;
  standard: string;
  location: string;
  deliverables: string;
  cardColor: string;
  accentColor: string;
  textColor: string;
  pillBg: string;
  previewImage: string;
  sheets: string[];
}

export interface CmsUpcomingItem {
  id: string;
  image: string;
  title: string;
  category: string;
  location: string;
  tons: string;
  description: string;
  status: string;
}

export interface CmsMetricCard {
  id: string;
  value: string;
  label: string;
  description?: string;
  color?: string;
}

export interface CmsChromeConfig {
  phone: string;
  email: string;
  topBarBadges: string[];
  headerLogo: string;
  aiscBadge: string;
  nisdBadge: string;
  enquireButtonLabel: string;
  navItems: CmsNavItem[];
  footerCtaEyebrow: string;
  footerCtaTitle: string;
  footerCtaQuote: string;
  footerCtaButton: string;
  footerBio: string;
  footerChips: string[];
  footerLogo: string;
  footerCopyright: string;
}

export interface CmsPageHeaderCopy {
  badge: string;
  title: string;
  subtitle: string;
}

export interface CmsGlobalMapSite {
  id: string;
  city: string;
  country: string;
  lon: number;
  lat: number;
  labelLon: number;
  labelLat: number;
}

export type HomeSectionKey =
  | 'hero'
  | 'aboutOverview'
  | 'visionMission'
  | 'statsAndPillars'
  | 'servicesDeck'
  | 'whyReasons'
  | 'softwarePartners'
  | 'globalDelivery'
  | 'testimonials'
  | 'enquireSection'
  | 'bottomCtaBanner';

export interface CmsHomeConfig {
  sectionOrder: HomeSectionKey[];
  showHero: boolean;
  showAboutOverview: boolean;
  showVisionMission: boolean;
  showStatsAndPillars: boolean;
  showServicesDeck: boolean;
  showWhyReasons: boolean;
  showSoftwarePartners: boolean;
  showGlobalDelivery: boolean;
  showTestimonials: boolean;
  showEnquireSection: boolean;
  showBottomCtaBanner: boolean;
  hero: {
    headlineLine1: string;
    headlineHighlight: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    videoUrl: string;
    posterUrl: string;
    stats: CmsHeroStat[];
    tickerItems: string[];
  };
  aboutEyebrow: string;
  aboutHeading: string;
  aboutParagraph1: string;
  aboutParagraph2: string;
  aboutButtonLabel: string;
  visionTitle: string;
  visionText: string;
  visionImage: string;
  missionTitle: string;
  missionText: string;
  missionImage: string;
  stats: CmsMetricCard[];
  pillars: CmsPillar[];
  servicesEyebrow: string;
  servicesHeading: string;
  serviceCards: CmsHomeServiceCard[];
  whyHeading: string;
  whyReasons: CmsWhyReason[];
  softwareEyebrow: string;
  softwareHeading: string;
  softwareLogos: CmsSoftwarePartner[];
  globalEyebrow: string;
  globalHeading: string;
  globalDescription: string;
  globalMapSites: CmsGlobalMapSite[];
  testimonialsEyebrow: string;
  testimonialsHeading: string;
  testimonials: CmsTestimonial[];
  enquireEyebrow: string;
  enquireHeading: string;
  enquireDescription: string;
  brochureButtonLabel: string;
  bottomBadge: string;
  bottomHeading: string;
  bottomDescription: string;
}

export interface CmsAboutConfig {
  header: CmsPageHeaderCopy;
  missionEyebrow: string;
  missionHeading: string;
  missionParagraphs: string[];
  scopeLabel: string;
  scopeText: string;
  scopeLeftTag: string;
  scopeRightTag: string;
  statementQuote: string;
  statementSubtext: string;
  stats: CmsMetricCard[];
  highlights: CmsMetricCard[];
  sectorsEyebrow: string;
  sectorsHeading: string;
  sectorsSubtitle: string;
  sectors: CmsSectorCard[];
}

export interface CmsServicesConfig {
  header: CmsPageHeaderCopy;
  services: CmsServiceDetailItem[];
  qaHeading: string;
  qaSubtitle: string;
  qualityTiers: CmsQualityTier[];
}

export interface CmsProjectsConfig {
  header: CmsPageHeaderCopy;
  featuredProjects: CmsProjectStackItem[];
  upcomingEyebrow: string;
  upcomingHeading: string;
  upcomingSubtitle: string;
  upcomingPipeline: CmsUpcomingItem[];
  ctaEyebrow: string;
  ctaHeading: string;
  ctaSubtitle: string;
  ctaButton: string;
}

export interface CmsDrawingsConfig {
  header: CmsPageHeaderCopy;
  sectionEyebrow: string;
  sectionHeading: string;
  sectionSubtitle: string;
  downloadButtonLabel: string;
  drawings: SampleDrawing[];
  qualityNotes: CmsMetricCard[];
}

export interface CmsTeamConfig {
  header: CmsPageHeaderCopy;
  sectionEyebrow: string;
  sectionHeading: string;
  sectionSubtitle: string;
  members: TeamMember[];
  highlights: CmsMetricCard[];
}

export interface CmsCareersConfig {
  header: CmsPageHeaderCopy;
  sectionEyebrow: string;
  sectionHeading: string;
  sectionSubtitle: string;
  jobs: JobOpening[];
}

export interface CmsContactConfig {
  header: CmsPageHeaderCopy;
  videoEyebrow: string;
  videoTitle: string;
  videoDescription: string;
  videoUrl: string;
  videoPosterUrl: string;
  videoPillars: { id: string; tag: string; text: string; color: string }[];
  quoteEyebrow: string;
  quoteHeading: string;
  quoteSubtitle: string;
  quoteSubmitButton: string;
  deckEyebrow: string;
  deckHeading: string;
  deckDescription: string;
  deckButtonLabel: string;
  brochureUrl: string;
  offices: CmsOfficeLocation[];
}

export interface CmsConfig {
  version: number;
  design: CmsDesignTokens;
  phoneUi: CmsPhoneUiConfig;
  chrome: CmsChromeConfig;
  home: CmsHomeConfig;
  about: CmsAboutConfig;
  services: CmsServicesConfig;
  projects: CmsProjectsConfig;
  drawings: CmsDrawingsConfig;
  team: CmsTeamConfig;
  careers: CmsCareersConfig;
  contact: CmsContactConfig;
}
