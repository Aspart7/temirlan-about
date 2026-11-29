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

export interface ShowcaseTabLink {
  label: string;
  href: string;
}

/**
 * Reusable scene configuration powering the homepage editorial Hero showcase.
 */
export interface ShowcaseSceneConfig {
  id: string;
  projectName: string;
  browserUrl: string;
  cardPosition?: "left" | "right";
  layerLabels: {
    screen: string;
    anchor: string;
    note: string;
  };
  screenshotSrc: string;
  screenshotAfterSrc?: string;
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
    uiShownLabel?: string;
    runSourceNote?: string;
    standUiCaption?: string;
    headlineBefore: string;
    headlineAfter: string;
    subtitleBefore?: string;
    subtitleAfter?: string;
    traceSequence?: string;
    idleHint: string;
    toggleToAfterLabel: string;
    toggleToBeforeLabel: string;
    compactBeforeLabel?: string;
    compactAfterLabel?: string;
    storageCounterLabel?: string;
    wipeSliderLabel: string;
    detailsToggleLabel: string;
    caseChain?: {
      task: string;
      action: string;
      check: string;
      code: string;
    };
    technicalDetails: ShowcaseTechDetail[];
    tabLinks?: ShowcaseTabLink[];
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
