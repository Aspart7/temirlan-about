export interface ShowcaseTechDetail {
  label: string;
  value: string;
}

export interface ShowcaseBoxPct {
  leftPct: number;
  topPct: number;
  widthPct: number;
  heightPct: number;
}

/**
 * Reusable scene configuration powering the homepage editorial Hero demo.
 * Supports swapping in additional interactive product captures (e.g.
 * "Проверка сайта перед релизом" with user-visible screen vs server failure card)
 * without changing layout or animation code.
 */
export interface ShowcaseSceneConfig {
  id: string;
  projectName: string;
  browserUrl: string;
  layerLabels: {
    screen: string;
    anchor: string;
    note: string;
  };
  screenshotSrc: string;
  screenshotAlt: string;
  badgeBefore: string;
  badgeAfter: string;
  targetBoxBefore: ShowcaseBoxPct;
  targetBoxAfter: ShowcaseBoxPct;
  pin: {
    leftPct: number;
    topPct: number;
    leaderTargetXPct: number;
    leaderTargetYPct: number;
    question: string;
  };
  proof: {
    beforeStateLabel: string;
    afterStateLabel: string;
    headlineBefore: string;
    headlineAfter: string;
    idleHint: string;
    toggleToAfterLabel: string;
    toggleToBeforeLabel: string;
    wipeSliderLabel: string;
    detailsToggleLabel: string;
    technicalDetails: ShowcaseTechDetail[];
  };
  links: {
    howItWorksHref: string;
    howItWorksLabel: string;
    primaryHref: string;
    primaryLabel: string;
    repoHref: string;
    repoLabel: string;
  };
}
