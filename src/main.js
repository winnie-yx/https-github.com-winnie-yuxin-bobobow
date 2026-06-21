import {
  DESIGN_HEIGHT,
  DESIGN_WIDTH,
  QUEST_SIDE_TAB_OPEN_THRESHOLD,
  QUEST_SIDE_TAB_WIDTH,
  SCREEN_TRANSITION_MS,
  TRAINING_DURATION_SECONDS,
  TRAINING_ERROR_STATUS_MESSAGES,
  TRAINING_FEEDBACK_MESSAGES,
  TRAINING_HINT_VISIBLE_MESSAGE_KEYS,
  TRAINING_MONSTER_BREAK_DURATION_MS,
  TRAINING_PAW_ACTIVE_SRC,
  TRAINING_PAW_NEXT_SRC,
  TRAINING_POSE_ARM_LEVEL_TOLERANCE,
  TRAINING_POSE_ARM_STRAIGHT_MIN_DEGREES,
  TRAINING_POSE_CONFIDENCE_THRESHOLD,
  TRAINING_POSE_FRAME_HEIGHT,
  TRAINING_POSE_FRAME_WIDTH,
  TRAINING_POSE_FRONT_KNEE_MAX_DEGREES,
  TRAINING_POSE_FRONT_KNEE_MIN_DEGREES,
  TRAINING_POSE_FRONT_KNEE_OFFSET_LIMIT,
  TRAINING_POSE_ISSUE_PRIORITY,
  TRAINING_POSE_ISSUE_STREAK_FRAMES,
  TRAINING_POSE_LANDMARKS,
  TRAINING_POSE_PASS_SECONDS,
  TRAINING_POSE_SKELETON_CONNECTIONS,
  TRAINING_POSE_TORSO_TILT_LIMIT,
  TRAINING_POSE_VALID_STREAK_FRAMES,
  TRAINING_STATUS_MESSAGES,
} from "./config.js";
import { qs, qsa } from "./utils/dom.js";
import { setupSculptCanvas } from "./utils/sculpt-canvas.js";

function updateSceneScale() {
  const scale = Math.min(
    window.innerWidth / DESIGN_WIDTH,
    window.innerHeight / DESIGN_HEIGHT
  );

  document.documentElement.style.setProperty(
    "--scene-scale",
    String(Math.min(scale, 1))
  );
}

updateSceneScale();
window.addEventListener("resize", updateSceneScale);

const loginCard = qs(".login-card");
const tabButtons = qsa(".login-tabs__button[data-mode-target]");
const loginPanels = qsa(".login-panel");
const loginForm = qs("[data-login-form]");
const loginAccountInput = qs("[data-login-account]");
const loginPasswordInput = qs("[data-login-password]");
const loginSubmitButton = qs("[data-login-submit]");
const loginSubmitLabel = qs("[data-login-submit-label]");
const loginStatus = qs("[data-login-status]");
const primaryActionButtons = qsa(".action-button--primary");
const screenNodes = qsa(".scene[data-screen]");
const navButtons = qsa("[data-nav-target]");
const passwordToggles = qsa("[data-password-toggle]");
const registerCard = qs(".register-card");
const registerTabButtons = qsa(".register-card__tab[data-register-mode-target]");
const registerPanels = qsa(".register-panel");
const registerAccountInput = qs("[data-register-account]");
const registerPasswordInput = qs("[data-register-password]");
const registerConfirmPasswordInput = qs("[data-register-confirm-password]");
const registerSubmitButton = qs("[data-register-submit]");
const registerAlert = qs("[data-register-alert]");
const registerAlertCloseButton = qs("[data-register-alert-close]");
let lastLoginMode = loginCard?.dataset.mode || "password";
const genderButtons = qsa("[data-gender-option]");
const ageDragSurface = qs("[data-age-drag-surface]");
const ageCurrent = qs("[data-age-current]");
const ageStepButtons = qsa("[data-age-step]");
const petCard = qs(".pet-card");
const petButtons = qsa("[data-pet-option]");
const petDragSurface = qs("[data-pet-drag-surface]");
const sculptCanvases = qsa("[data-sculpt-canvas]");
const sideTabButtons = qsa(".quest-side-tab__item");
const questCard = qs(".quest-card");
const questIntensityButtons = qsa("[data-quest-intensity]");
const questCharacter = qs("[data-quest-character]");
const questBubble = qs("[data-quest-bubble]");
const questStatus = qs("[data-quest-status]");
const questLevel = qs("[data-quest-level]");
const questExp = qs("[data-quest-exp]");
const clothesScene = qs("[data-clothes-scene]");
const clothesAvatar = qs("[data-clothes-avatar]");
const clothesTabButtons = qsa("[data-clothes-tab]");
const clothesPanels = qsa("[data-clothes-panel]");
const clothesItemButtons = qsa("[data-clothes-item]");
const clothesProductNodes = qsa("[data-clothes-product]");
const clothesAvatarBody = qs(".clothes-avatar__body");
const clothesPreviewHeadwear = qs("[data-clothes-preview-headwear]");
const clothesPreviewOutfit = qs("[data-clothes-preview-outfit]");
const clothesPawBalance = qs("[data-clothes-paw-balance]");
const clothesChestBalance = qs("[data-clothes-chest-balance]");
const clothesSaveButton = qs("[data-clothes-save]");
const clothesDoneButton = qs("[data-clothes-done]");
const clothesNotice = qs("[data-clothes-notice]");
const clothesPurchaseModal = qs("[data-clothes-purchase-modal]");
const clothesPurchaseTotal = qs("[data-clothes-purchase-total]");
const clothesPurchaseCancelButton = qs("[data-clothes-purchase-cancel]");
const clothesPurchaseConfirmButton = qs("[data-clothes-purchase-confirm]");
const movementOptionButtons = qsa("[data-movement-option]");
const sideTabNodes = qsa("[data-side-tab]");
const sideTabEdges = qsa("[data-side-tab-edge]");
const circlePostTriggers = qsa("[data-circle-post-trigger]");
const circleChatTriggers = qsa("[data-circle-chat-trigger]");
const circleCheerButtons = qsa("[data-circle-cheer]");
const circlePostBackButtons = qsa("[data-circle-post-back]");
const circleChatBackButtons = qsa("[data-circle-chat-back]");
const circlePostDetailTitle = qs("[data-circle-post-detail-title]");
const circlePostDetailCaption = qs("[data-circle-post-detail-caption]");
const circlePostDetailAvatar = qs("[data-circle-post-detail-avatar]");
const circlePostDetailImage = qs("[data-circle-post-detail-image]");
const circlePostDropzone = qs("[data-circle-post-dropzone]");
const circlePostStickersLayer = qs("[data-circle-post-stickers-layer]");
const circlePostStickerButtons = qsa("[data-circle-sticker]");
const circleFriendSearchInput = qs("[data-circle-friend-search-input]");
const circleFriendSearchButton = qs("[data-circle-friend-search]");
const circleFriendSearchModal = qs("[data-circle-friend-search-modal]");
const circleFriendSearchCloseButton = qs("[data-circle-friend-search-close]");
const circleFriendSearchResult = qs("[data-circle-friend-search-result]");
const circleFriendRequestsButton = qs("[data-circle-friend-requests]");
const circleFriendRequestsModal = qs("[data-circle-friend-requests-modal]");
const circleFriendRequestsCloseButton = qs("[data-circle-friend-requests-close]");
const circleFriendRequestsList = qs("[data-circle-friend-requests-list]");
const circleRequestBadge = qs("[data-circle-request-badge]");
const circleOwnIdButton = qs("[data-circle-own-id]");
const circleOwnIdValue = qs("[data-circle-own-id-value]");
const circleOwnIdAvatar = qs("[data-circle-own-id-avatar]");
const circleCheerTimers = new WeakMap();
const trainingScene = qs("[data-training-scene]");
const trainingTimerValue = qs("[data-training-timer]");
const trainingProgressTrack = qs(".training-scene__progress-track");
const trainingProgressComplete = qs("[data-training-progress-complete]");
const trainingProgressActive = qs("[data-training-progress-active]");
const trainingMonsters = qsa(".training-scene__monster");
const trainingProgressMarkerCurrent = qs("[data-training-progress-marker-current]");
const trainingProgressMarkerNext = qs("[data-training-progress-marker-next]");
const trainingProgressMarkerCurrentImage = qs("[data-training-progress-marker-current-image]");
const trainingProgressMarkerNextImage = qs("[data-training-progress-marker-next-image]");
const trainingCameraLayer = qs("[data-training-camera-layer]");
const trainingPoseVideo = qs("[data-training-pose-video]");
const trainingPoseCanvas = qs("[data-training-pose-canvas]");
const trainingFeedbackNode = qs("[data-training-feedback]");
const trainingHintNode = qs("[data-training-hint]");
const trainingCameraStatus = qs("[data-training-camera-status]");
const trainingPassMeter = qs("[data-training-pass-meter]");
const trainingCameraAction = qs("[data-training-camera-action]");
const rewardingConfetti = qs("[data-rewarding-confetti]");
const rewardHeartValue = qs("[data-reward-heart-value]");
const rewardPawValue = qs("[data-reward-paw-value]");
const rewardChestValue = qs("[data-reward-chest-value]");
const reportSyncButton = qs("[data-report-sync]");
const reportSyncLabel = qs("[data-report-sync-label]");
const reportSyncToast = qs("[data-report-sync-toast]");
const logoutButton = qs("[data-logout-button]");
const questSubtitleName = qs("[data-quest-subtitle-name]");
const LOGIN_CREDENTIALS_STORAGE_KEY = "boboBow.loginCredentials";
const CURRENT_ACCOUNT_STORAGE_KEY = "boboBow.currentAccount";
const USER_STATS_STORAGE_KEY = "boboBow.userStats";
const FRIEND_STATE_STORAGE_KEY = "boboBow.friendState";
const ADMIN_ACCOUNT = "admin";
const JIMMY_ACCOUNT = "jimmy";
const LOGIN_SUCCESS_DELAY_MS = 680;
const LOGIN_DEFAULT_PLACEHOLDERS = {
  account: "Username / Email",
  password: "Password",
};
const DEFAULT_USER_STATS = {
  level: 5,
  currentExp: 85,
  maxExp: 100,
  pawBalance: 35,
  chestBalance: 15,
};
const ADMIN_USER_STATS = {
  level: 8,
  currentExp: 40,
  maxExp: 100,
  pawBalance: 35,
  chestBalance: 15,
};
const JIMMY_USER_STATS = {
  level: 5,
  currentExp: 95,
  maxExp: 100,
  pawBalance: 35,
  chestBalance: 15,
};
const DEFAULT_FRIEND_USERS = [
  {
    account: "leo",
    id: "1001",
    name: "Leo",
    avatar: "./assets/circle-avatar-leo.png",
    online: true,
  },
  {
    account: "jimmy_cook",
    id: "1002",
    name: "Jimmy cook",
    avatar: "./assets/circle-avatar-jimmy.png",
    online: true,
  },
  {
    account: "alexander",
    id: "1003",
    name: "Alexander Lee",
    avatar: "./assets/circle-avatar-alexander.png",
    online: false,
  },
  {
    account: "audrey",
    id: "1004",
    name: "Audrey kim",
    avatar: "./assets/circle-avatar-audrey.png",
    online: true,
  },
];
const REWARD_RULES = {
  easy: {
    hearts: [5, 8],
    paws: [3, 6],
    chests: [1, 1],
    chestChance: 0.15,
  },
  standard: {
    hearts: [9, 14],
    paws: [6, 10],
    chests: [1, 1],
    chestChance: 0.3,
  },
  challenge: {
    hearts: [15, 22],
    paws: [10, 16],
    chests: [1, 2],
    chestChance: 0.5,
  },
};
let screenTransitionTimer = 0;
let loginSubmitTimer = 0;
let suppressRegisterAccountBlur = false;
let questCharacterTimer = 0;
let trainingTickTimer = 0;
let rewardingTransitionTimer = 0;
let shouldGrantRewarding = false;
let pendingRewardSummary = {
  hearts: 10,
  paws: 2,
  chests: 1,
};
const trainingMonsterBreakTimers = new WeakMap();
let selectedGender = null;
let currentAge = Number(ageCurrent?.textContent || 8);
let currentPet = Number(petCard?.dataset.petIndex || 0);
let currentQuestIntensity = questCard?.dataset.intensity || "standard";
let currentClothesTab = clothesScene?.dataset.mode || "clothes";
let currentMovement = clothesAvatar?.dataset.movement || "idle";
let currentCircleSticker =
  circlePostStickerButtons.find((button) => button.classList.contains("is-active")) ||
  null;
let circleStickerDrag = null;
const clothesSelection = {
  headwear: null,
  outfit: null,
};
let activeClothesItemId = null;
let clothesSaveFeedback = false;
const sideTabStates = new Map(
  sideTabNodes.map((node) => [
    node.dataset.sideTabScreen || "",
    {
      screen: node.dataset.sideTabScreen || "",
      node,
      edge:
        sideTabEdges.find(
          (edge) => edge.dataset.sideTabScreen === node.dataset.sideTabScreen
        ) || null,
      isOpen: false,
      pointerId: null,
      startX: 0,
      startReveal: 0,
      reveal: 0,
    },
  ])
);
let trainingRemainingSeconds = TRAINING_DURATION_SECONDS;
let trainingBrokenMonsterCount = 0;
let trainingPoseRuntime = createTrainingPoseRuntime();
let reportSyncTimer = 0;

function setLoginMode(mode) {
  if (!loginCard) {
    return;
  }

  loginCard.dataset.mode = mode;
  lastLoginMode = mode;

  tabButtons.forEach((button) => {
    const isActive = button.dataset.modeTarget === mode;

    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", String(isActive));
    button.tabIndex = isActive ? 0 : -1;
  });

  loginPanels.forEach((panel) => {
    const isActive = panel.id === `panel-${mode}`;

    panel.classList.toggle("is-active", isActive);
    panel.setAttribute("aria-hidden", String(!isActive));
  });
}

function getStoredLoginCredentials() {
  try {
    const rawCredentials = window.localStorage.getItem(LOGIN_CREDENTIALS_STORAGE_KEY);
    const credentials = rawCredentials ? JSON.parse(rawCredentials) : null;

    return {
      account: typeof credentials?.account === "string" ? credentials.account : "",
      password: typeof credentials?.password === "string" ? credentials.password : "",
    };
  } catch (error) {
    return { account: "", password: "" };
  }
}

function storeLoginCredentials(account, password) {
  try {
    window.localStorage.setItem(
      LOGIN_CREDENTIALS_STORAGE_KEY,
      JSON.stringify({
        account,
        password,
        updatedAt: new Date().toISOString(),
      })
    );
  } catch (error) {
    console.warn("Unable to store login credentials.", error);
  }
}

function hydrateStoredLoginCredentials() {
  const credentials = getStoredLoginCredentials();

  if (loginAccountInput && credentials.account) {
    loginAccountInput.value = credentials.account;
  }

  if (loginPasswordInput && credentials.password) {
    loginPasswordInput.value = credentials.password;
  }
}

function accountsMatch(left, right) {
  return left.trim().toLowerCase() === right.trim().toLowerCase();
}

function normalizeAccount(account) {
  return account.trim().toLowerCase();
}

function getUserStatsStore() {
  try {
    const rawStats = window.localStorage.getItem(USER_STATS_STORAGE_KEY);
    const stats = rawStats ? JSON.parse(rawStats) : {};

    return stats && typeof stats === "object" ? stats : {};
  } catch (error) {
    return {};
  }
}

function storeUserStats(account, stats) {
  const normalizedAccount = normalizeAccount(account);

  if (!normalizedAccount) {
    return;
  }

  try {
    const statsStore = getUserStatsStore();
    statsStore[normalizedAccount] = {
      level: Number(stats.level) || DEFAULT_USER_STATS.level,
      currentExp: Number(stats.currentExp) || 0,
      maxExp: Number(stats.maxExp) || DEFAULT_USER_STATS.maxExp,
      pawBalance:
        typeof stats.pawBalance === "number"
          ? stats.pawBalance
          : DEFAULT_USER_STATS.pawBalance,
      chestBalance:
        typeof stats.chestBalance === "number"
          ? stats.chestBalance
          : DEFAULT_USER_STATS.chestBalance,
      ownedClothes: Array.isArray(stats.ownedClothes) ? stats.ownedClothes : [],
      savedClothes:
        stats.savedClothes && typeof stats.savedClothes === "object"
          ? {
              headwear:
                typeof stats.savedClothes.headwear === "string"
                  ? stats.savedClothes.headwear
                  : null,
              outfit:
                typeof stats.savedClothes.outfit === "string"
                  ? stats.savedClothes.outfit
                  : null,
            }
          : { headwear: null, outfit: null },
      updatedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(USER_STATS_STORAGE_KEY, JSON.stringify(statsStore));
  } catch (error) {
    console.warn("Unable to store user stats.", error);
  }
}

function getUserStats(account) {
  const normalizedAccount = normalizeAccount(account);
  const savedStats = normalizedAccount ? getUserStatsStore()[normalizedAccount] : null;
  const hasLegacyWallet =
    typeof savedStats?.heartBalance === "number" &&
    typeof savedStats?.chestBalance !== "number";
  const savedPawBalance = hasLegacyWallet
    ? savedStats.heartBalance
    : savedStats?.pawBalance;
  const savedChestBalance = hasLegacyWallet
    ? savedStats?.pawBalance
    : savedStats?.chestBalance;
  const fallbackStats =
    accountsMatch(account, ADMIN_ACCOUNT)
      ? ADMIN_USER_STATS
      : accountsMatch(account, JIMMY_ACCOUNT)
        ? JIMMY_USER_STATS
        : DEFAULT_USER_STATS;

  return {
    level: Number(savedStats?.level) || fallbackStats.level,
    currentExp:
      typeof savedStats?.currentExp === "number"
        ? savedStats.currentExp
        : fallbackStats.currentExp,
    maxExp: Number(savedStats?.maxExp) || fallbackStats.maxExp,
    pawBalance:
      typeof savedPawBalance === "number"
        ? savedPawBalance
        : fallbackStats.pawBalance,
    chestBalance:
      typeof savedChestBalance === "number"
        ? savedChestBalance
        : fallbackStats.chestBalance,
    ownedClothes: Array.isArray(savedStats?.ownedClothes) ? savedStats.ownedClothes : [],
    savedClothes:
      savedStats?.savedClothes && typeof savedStats.savedClothes === "object"
        ? {
            headwear:
              typeof savedStats.savedClothes.headwear === "string"
                ? savedStats.savedClothes.headwear
                : null,
            outfit:
              typeof savedStats.savedClothes.outfit === "string"
                ? savedStats.savedClothes.outfit
                : null,
          }
        : { headwear: null, outfit: null },
  };
}

function ensureUserStats(account) {
  const normalizedAccount = normalizeAccount(account);
  const statsStore = getUserStatsStore();
  const fallbackStats =
    accountsMatch(account, ADMIN_ACCOUNT)
      ? ADMIN_USER_STATS
      : accountsMatch(account, JIMMY_ACCOUNT)
        ? JIMMY_USER_STATS
        : DEFAULT_USER_STATS;

  if (!normalizedAccount) {
    return fallbackStats;
  }

  if (!statsStore[normalizedAccount]) {
    storeUserStats(account, fallbackStats);
  }

  return getUserStats(account);
}

function setCurrentAccount(account) {
  try {
    window.localStorage.setItem(CURRENT_ACCOUNT_STORAGE_KEY, account.trim());
  } catch (error) {
    console.warn("Unable to store current account.", error);
  }
}

function getCurrentAccount() {
  try {
    return window.localStorage.getItem(CURRENT_ACCOUNT_STORAGE_KEY) || "";
  } catch (error) {
    return "";
  }
}

function clearCurrentAccount() {
  try {
    window.localStorage.removeItem(CURRENT_ACCOUNT_STORAGE_KEY);
  } catch (error) {
    console.warn("Unable to clear current account.", error);
  }
}

function getDisplayNameForAccount(account) {
  const normalizedAccount = normalizeAccount(account);

  if (!normalizedAccount) {
    return "Guest";
  }

  if (accountsMatch(normalizedAccount, ADMIN_ACCOUNT)) {
    return "Admin";
  }

  if (accountsMatch(normalizedAccount, JIMMY_ACCOUNT)) {
    return "Jimmy";
  }

  return normalizedAccount.replace(/[_-]+/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function getFriendStateStore() {
  try {
    const rawState = window.localStorage.getItem(FRIEND_STATE_STORAGE_KEY);
    const state = rawState ? JSON.parse(rawState) : null;

    return state && typeof state === "object"
      ? {
          users: state.users && typeof state.users === "object" ? state.users : {},
          friendships:
            state.friendships && typeof state.friendships === "object"
              ? state.friendships
              : {},
          requests: Array.isArray(state.requests) ? state.requests : [],
        }
      : { users: {}, friendships: {}, requests: [] };
  } catch (error) {
    return { users: {}, friendships: {}, requests: [] };
  }
}

function storeFriendState(state) {
  try {
    window.localStorage.setItem(FRIEND_STATE_STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.warn("Unable to store friend state.", error);
  }
}

function getNextFriendUserId(usersById) {
  const usedIds = new Set(Object.keys(usersById));
  let idNumber = 1000;

  while (usedIds.has(String(idNumber))) {
    idNumber += 1;
  }

  return String(idNumber);
}

function createCurrentFriendUser(account = getCurrentAccount(), id = "1000") {
  const normalizedAccount = normalizeAccount(account || JIMMY_ACCOUNT) || JIMMY_ACCOUNT;

  return {
    account: normalizedAccount,
    id,
    name: getDisplayNameForAccount(normalizedAccount),
    avatar: "./assets/circle-avatar-jimmy.png",
    online: true,
  };
}

function ensureFriendState(account = getCurrentAccount()) {
  const state = getFriendStateStore();
  const usersById = { ...state.users };

  DEFAULT_FRIEND_USERS.forEach((user) => {
    usersById[user.id] = {
      ...usersById[user.id],
      ...user,
    };
  });

  const normalizedCurrentAccount = normalizeAccount(account || JIMMY_ACCOUNT) || JIMMY_ACCOUNT;
  const existingCurrentUser = Object.values(usersById).find((user) =>
    accountsMatch(user.account || "", normalizedCurrentAccount)
  );
  const currentId = existingCurrentUser?.id || getNextFriendUserId(usersById);
  const currentUser = createCurrentFriendUser(account, currentId);

  usersById[currentId] = {
    ...currentUser,
    ...existingCurrentUser,
    id: currentId,
    account: currentUser.account,
    name: currentUser.name,
    online: true,
  };

  const nextState = {
    users: usersById,
    friendships: state.friendships,
    requests: state.requests,
  };

  storeFriendState(nextState);
  return nextState;
}

function getCurrentFriendUser(account = getCurrentAccount()) {
  const state = ensureFriendState(account);
  const normalizedAccount = normalizeAccount(account || JIMMY_ACCOUNT) || JIMMY_ACCOUNT;

  return Object.values(state.users).find((user) =>
    accountsMatch(user.account || "", normalizedAccount)
  );
}

function getFriendKey(leftId, rightId) {
  return [leftId, rightId].sort().join(":");
}

function areFriends(leftId, rightId, state = ensureFriendState()) {
  return Boolean(state.friendships[getFriendKey(leftId, rightId)]);
}

function getPendingFriendRequest(fromId, toId, state = ensureFriendState()) {
  return state.requests.find(
    (request) => request.fromId === fromId && request.toId === toId && request.status === "pending"
  );
}

function getIncomingFriendRequests(account = getCurrentAccount()) {
  const state = ensureFriendState(account);
  const currentUser = getCurrentFriendUser(account);

  if (!currentUser) {
    return [];
  }

  return state.requests.filter(
    (request) => request.toId === currentUser.id && request.status === "pending"
  );
}

function renderQuestSubtitleName(account = getCurrentAccount()) {
  const currentUser = getCurrentFriendUser(account || JIMMY_ACCOUNT);

  if (questSubtitleName) {
    questSubtitleName.textContent = currentUser?.name || getDisplayNameForAccount(account || JIMMY_ACCOUNT);
  }
}

function renderQuestUserStats(account = getCurrentAccount()) {
  const stats = getUserStats(account);
  const maxExp = Math.max(1, stats.maxExp);
  const currentExp = Math.max(0, Math.min(stats.currentExp, maxExp));
  const progressPercent = (currentExp / maxExp) * 100;

  if (questLevel) {
    questLevel.textContent = `Lv.${stats.level}`;
  }

  if (questExp) {
    questExp.textContent = `${currentExp}/${maxExp}`;
  }

  if (questStatus) {
    questStatus.style.setProperty("--quest-progress", `${progressPercent.toFixed(2)}%`);
  }
}

function renderClothesWallet(account = getCurrentAccount()) {
  const stats = getUserStats(account);

  if (clothesPawBalance) {
    clothesPawBalance.textContent = String(stats.pawBalance);
  }

  if (clothesChestBalance) {
    clothesChestBalance.textContent = String(stats.chestBalance);
  }
}

function isClothesOwned(id, account = getCurrentAccount()) {
  return getUserStats(account).ownedClothes.includes(id);
}

function getSavedClothesSelection(account = getCurrentAccount()) {
  const stats = getUserStats(account);
  const ownedClothes = new Set(stats.ownedClothes);
  const savedClothes = stats.savedClothes || {};

  return {
    headwear: ownedClothes.has(savedClothes.headwear) ? savedClothes.headwear : null,
    outfit: ownedClothes.has(savedClothes.outfit) ? savedClothes.outfit : null,
  };
}

function loadSavedClothesSelection(account = getCurrentAccount()) {
  const savedSelection = getSavedClothesSelection(account);

  clothesSelection.headwear = savedSelection.headwear;
  clothesSelection.outfit = savedSelection.outfit;
  activeClothesItemId = null;
  clothesSaveFeedback = false;
  hideClothesNotice();
  closeClothesPurchaseModal();
  renderClothesSelection();
}

function renderClothesProducts(account = getCurrentAccount()) {
  const stats = getUserStats(account);
  const ownedClothes = new Set(stats.ownedClothes);

  clothesProductNodes.forEach((product) => {
    const id = product.dataset.clothesProduct || "";
    product.classList.toggle("is-owned", ownedClothes.has(id));
  });

  updateClothesPurchaseLabel(account);
}

function updateClothesPurchaseLabel(account = getCurrentAccount()) {
  if (!clothesDoneButton) {
    return;
  }

  const summary = getSelectedClothesPurchaseSummary(account);
  const isOwned = summary.selectedButtons.length > 0 && summary.unownedButtons.length === 0;

  clothesDoneButton.textContent = isOwned ? "Owned" : "Purchase";
  updateClothesSaveButton(account);
}

function canSaveClothesSelection(account = getCurrentAccount()) {
  const stats = getUserStats(account);
  const selectedButtons = getSelectedClothesButtons();

  return (
    selectedButtons.length > 0 &&
    selectedButtons.every((button) =>
      stats.ownedClothes.includes(button.dataset.clothesId || "")
    )
  );
}

function updateClothesSaveButton(account = getCurrentAccount()) {
  if (!clothesSaveButton) {
    return;
  }

  const canSave = canSaveClothesSelection(account);

  clothesSaveButton.disabled = !canSave;
  clothesSaveButton.classList.toggle("is-enabled", canSave);
  clothesSaveButton.classList.toggle("is-saved", canSave && clothesSaveFeedback);
  clothesSaveButton.textContent = canSave && clothesSaveFeedback ? "Saved" : "Save";
  clothesSaveButton.setAttribute("aria-disabled", String(!canSave));
}

function buyClothesItem(button, account = getCurrentAccount()) {
  const id = button?.dataset.clothesId || "";
  const price = Number(button?.dataset.clothesPrice) || 0;

  if (!id || isClothesOwned(id, account)) {
    return true;
  }

  const stats = getUserStats(account);

  if (stats.pawBalance < price) {
    button.classList.remove("is-insufficient");
    void button.offsetWidth;
    button.classList.add("is-insufficient");
    return false;
  }

  const nextStats = {
    ...stats,
    pawBalance: stats.pawBalance - price,
    ownedClothes: [...stats.ownedClothes, id],
  };

  storeUserStats(account, nextStats);
  renderClothesWallet(account);
  renderClothesProducts(account);
  return true;
}

function getSelectedClothesButtons() {
  return Object.values(clothesSelection)
    .filter(Boolean)
    .map((id) => clothesItemButtons.find((button) => button.dataset.clothesId === id))
    .filter(Boolean);
}

function getSelectedClothesPurchaseSummary(account = getCurrentAccount()) {
  const selectedButtons = getSelectedClothesButtons();
  const stats = getUserStats(account);
  const unownedButtons = selectedButtons.filter(
    (button) => !stats.ownedClothes.includes(button.dataset.clothesId || "")
  );
  const totalPrice = unownedButtons.reduce(
    (sum, button) => sum + (Number(button.dataset.clothesPrice) || 0),
    0
  );

  return {
    selectedButtons,
    unownedButtons,
    totalPrice,
  };
}

function showClothesNotice(message) {
  if (!clothesNotice) {
    return;
  }

  clothesNotice.textContent = message;
  clothesNotice.hidden = false;
  clothesNotice.classList.remove("is-visible");
  void clothesNotice.offsetWidth;
  clothesNotice.classList.add("is-visible");
}

function hideClothesNotice() {
  if (!clothesNotice) {
    return;
  }

  clothesNotice.hidden = true;
  clothesNotice.classList.remove("is-visible");
}

function openClothesPurchaseModal(totalPrice) {
  if (!clothesPurchaseModal) {
    return;
  }

  if (clothesPurchaseTotal) {
    clothesPurchaseTotal.textContent = String(totalPrice);
  }

  clothesPurchaseModal.hidden = false;
  clothesPurchaseModal.setAttribute("aria-hidden", "false");
  clothesPurchaseModal.classList.add("is-visible");
}

function closeClothesPurchaseModal() {
  if (!clothesPurchaseModal) {
    return;
  }

  clothesPurchaseModal.classList.remove("is-visible");
  clothesPurchaseModal.setAttribute("aria-hidden", "true");
  clothesPurchaseModal.hidden = true;
}

function requestSelectedClothesPurchase(account = getCurrentAccount()) {
  const { totalPrice } = getSelectedClothesPurchaseSummary(account);

  if (totalPrice <= 0) {
    hideClothesNotice();
    updateClothesPurchaseLabel(account);
    return;
  }

  hideClothesNotice();
  openClothesPurchaseModal(totalPrice);
}

function confirmSelectedClothesPurchase(account = getCurrentAccount()) {
  const stats = getUserStats(account);
  const { unownedButtons, totalPrice } = getSelectedClothesPurchaseSummary(account);

  if (totalPrice > stats.pawBalance) {
    closeClothesPurchaseModal();
    showClothesNotice("Not enough paws.");
    return false;
  }

  if (unownedButtons.length > 0) {
    const nextStats = {
      ...stats,
      pawBalance: stats.pawBalance - totalPrice,
      ownedClothes: [
        ...stats.ownedClothes,
        ...unownedButtons.map((button) => button.dataset.clothesId || ""),
      ],
    };

    storeUserStats(account, nextStats);
    renderClothesWallet(account);
    renderClothesProducts(account);
  }

  closeClothesPurchaseModal();
  hideClothesNotice();
  updateClothesPurchaseLabel(account);
  return true;
}

function saveCurrentClothesSelection(account = getCurrentAccount()) {
  if (!canSaveClothesSelection(account)) {
    return false;
  }

  const stats = getUserStats(account);

  storeUserStats(account, {
    ...stats,
    savedClothes: {
      headwear: clothesSelection.headwear,
      outfit: clothesSelection.outfit,
    },
  });

  clothesSaveFeedback = true;
  clothesSaveButton?.classList.remove("is-pressed");
  void clothesSaveButton?.offsetWidth;
  clothesSaveButton?.classList.add("is-pressed");
  updateClothesSaveButton(account);
  return true;
}

function randomInteger(min, max) {
  const low = Math.ceil(min);
  const high = Math.floor(max);
  return Math.floor(Math.random() * (high - low + 1)) + low;
}

function randomFromRange(range) {
  return randomInteger(range[0], range[1]);
}

function generateTrainingRewards(intensity) {
  const rule = REWARD_RULES[intensity] || REWARD_RULES.standard;

  return {
    hearts: randomFromRange(rule.hearts),
    paws: randomFromRange(rule.paws),
    chests: Math.random() <= rule.chestChance ? randomFromRange(rule.chests) : 0,
  };
}

function addHeartExp(account, hearts) {
  const stats = getUserStats(account);
  const maxExp = Math.max(1, stats.maxExp);
  const totalExp = stats.currentExp + Math.max(0, hearts);
  const levelGain = Math.floor(totalExp / maxExp);
  const nextStats = {
    ...stats,
    level: stats.level + levelGain,
    currentExp: totalExp % maxExp,
    maxExp,
  };

  storeUserStats(account, nextStats);
  return nextStats;
}

function addTrainingRewards(account, rewards) {
  const statsAfterExp = addHeartExp(account, rewards.hearts);
  const nextStats = {
    ...statsAfterExp,
    pawBalance: statsAfterExp.pawBalance + rewards.paws,
    chestBalance: statsAfterExp.chestBalance + rewards.chests,
  };

  storeUserStats(account, nextStats);
  renderQuestUserStats(account);
  renderClothesWallet(account);
  return nextStats;
}

function renderRewardSummary(summary = pendingRewardSummary) {
  if (rewardHeartValue) {
    rewardHeartValue.textContent = `+${summary.hearts}`;
  }

  if (rewardPawValue) {
    rewardPawValue.textContent = `+${summary.paws}`;
  }

  if (rewardChestValue) {
    rewardChestValue.textContent = `+${summary.chests}`;
  }
}

function prepareRewardingScreen() {
  if (shouldGrantRewarding) {
    pendingRewardSummary = generateTrainingRewards(currentQuestIntensity);
    addTrainingRewards(getCurrentAccount(), pendingRewardSummary);
    shouldGrantRewarding = false;
  }

  renderRewardSummary();
}

function setLoginFieldError(input, message, options = {}) {
  if (!input) {
    return;
  }

  const { clearValue = false, showMessageInPlaceholder = false } = options;
  const group = input.closest(".password-panel__field-group");
  const field = group?.querySelector(".field");
  const errorNode = group?.querySelector("[data-login-error]");
  const fallbackPlaceholder =
    input === loginAccountInput
      ? LOGIN_DEFAULT_PLACEHOLDERS.account
      : LOGIN_DEFAULT_PLACEHOLDERS.password;

  if (clearValue) {
    input.value = "";
  }

  field?.classList.toggle("field--error", Boolean(message));
  input.setAttribute("aria-invalid", String(Boolean(message)));
  input.placeholder = showMessageInPlaceholder && message
    ? message
    : input.dataset.defaultPlaceholder || fallbackPlaceholder;

  if (errorNode) {
    errorNode.textContent = "";
  }
}

function clearLoginFieldError(input) {
  setLoginFieldError(input, "");
}

function setLoginStatus(message, state = "") {
  if (!loginStatus) {
    return;
  }

  loginStatus.textContent = message;
  loginStatus.classList.toggle("is-error", state === "error");
  loginStatus.classList.toggle("is-success", state === "success");
}

function setLoginLoading(isLoading) {
  if (loginSubmitButton) {
    loginSubmitButton.disabled = isLoading;
    loginSubmitButton.classList.toggle("is-loading", isLoading);
  }

  if (loginSubmitLabel) {
    loginSubmitLabel.textContent = isLoading ? "Logging in..." : "Log in";
  }
}

function resetLoginFormState(options = {}) {
  const { clearValues = false } = options;

  window.clearTimeout(loginSubmitTimer);
  setLoginLoading(false);
  setLoginStatus("");
  clearLoginFieldError(loginAccountInput);
  clearLoginFieldError(loginPasswordInput);

  if (clearValues) {
    if (loginAccountInput) {
      loginAccountInput.value = "";
    }
    if (loginPasswordInput) {
      loginPasswordInput.value = "";
    }
  }
}

function validateLoginFields() {
  const account = loginAccountInput?.value.trim() || "";
  const password = loginPasswordInput?.value || "";
  const storedCredentials = getStoredLoginCredentials();
  const isAdminAccount = accountsMatch(account, ADMIN_ACCOUNT);
  const errors = [];

  clearLoginFieldError(loginAccountInput);
  clearLoginFieldError(loginPasswordInput);
  setLoginStatus("");

  if (!account) {
    errors.push({ input: loginAccountInput, message: "account" });
  }

  if (!isAdminAccount && !password.trim()) {
    errors.push({ input: loginPasswordInput, message: "password" });
  }

  if (errors.length === 0 && !isAdminAccount) {
    if (!storedCredentials.account || !accountsMatch(account, storedCredentials.account)) {
      errors.push({
        input: loginAccountInput,
        message: "Account does not exist.",
        clearValue: true,
        showMessageInPlaceholder: true,
      });
    } else if (password !== storedCredentials.password) {
      errors.push({
        input: loginPasswordInput,
        message: "Wrong password.",
        clearValue: true,
        showMessageInPlaceholder: true,
      });
    }
  }

  errors.forEach(({ input, message, clearValue, showMessageInPlaceholder }) => {
    setLoginFieldError(input, message, { clearValue, showMessageInPlaceholder });
  });

  return {
    isValid: errors.length === 0,
    firstInvalidInput: errors[0]?.input || null,
    account,
    password,
  };
}

function handlePasswordLoginSubmit(event) {
  event.preventDefault();
  window.clearTimeout(loginSubmitTimer);

  if (loginSubmitButton?.disabled) {
    return;
  }

  const result = validateLoginFields();

  if (!result.isValid) {
    result.firstInvalidInput?.focus();
    return;
  }

  setLoginLoading(true);
  setLoginStatus("Logging you in...", "success");
  setCurrentAccount(result.account);
  ensureUserStats(result.account);

  if (!accountsMatch(result.account, ADMIN_ACCOUNT)) {
    storeLoginCredentials(result.account, result.password);
  }

  loginSubmitTimer = window.setTimeout(() => {
    setLoginLoading(false);
    setScreen("quest");
  }, LOGIN_SUCCESS_DELAY_MS);
}

function setRegisterFieldError(input, hasError) {
  const fallbackPlaceholder = input?.dataset.defaultPlaceholder || input?.placeholder || "";

  input?.closest(".field")?.classList.toggle("field--error", hasError);
  input?.setAttribute("aria-invalid", String(hasError));

  if (input) {
    input.placeholder = fallbackPlaceholder;
  }
}

function clearRegisterFieldError(input) {
  setRegisterFieldError(input, false);
}

function isRegisteredAccount(account) {
  const storedCredentials = getStoredLoginCredentials();

  return Boolean(
    account &&
      (
        accountsMatch(account, ADMIN_ACCOUNT) ||
        (
          storedCredentials.account &&
          accountsMatch(account, storedCredentials.account)
        )
      )
  );
}

function showRegisterAlert() {
  if (!registerAlert) {
    return;
  }

  registerAlert.classList.add("is-visible");
  registerAlert.setAttribute("aria-hidden", "false");
  window.setTimeout(() => registerAlertCloseButton?.focus(), 0);
}

function hideRegisterAlert(options = {}) {
  if (!registerAlert) {
    return;
  }

  registerAlert.classList.remove("is-visible");
  registerAlert.setAttribute("aria-hidden", "true");

  if (options.restoreFocus !== false) {
    registerAccountInput?.focus();
  }
}

function showRegisterAccountAlreadyExists() {
  setRegisterFieldError(registerAccountInput, true);
  showRegisterAlert();
}

function handleRegisterPasswordSubmit() {
  const account = registerAccountInput?.value.trim() || "";
  const password = registerPasswordInput?.value || "";
  const confirmPassword = registerConfirmPasswordInput?.value || "";
  const errors = [];
  let duplicateAccountInput = null;

  [registerAccountInput, registerPasswordInput, registerConfirmPasswordInput].forEach(
    clearRegisterFieldError
  );

  if (!account) {
    errors.push(registerAccountInput);
  }

  if (!password.trim()) {
    errors.push(registerPasswordInput);
  }

  if (!confirmPassword.trim() || confirmPassword !== password) {
    errors.push(registerConfirmPasswordInput);
  }

  if (isRegisteredAccount(account)) {
    duplicateAccountInput = registerAccountInput;
    errors.push(registerAccountInput);
  }

  if (errors.length) {
    errors.forEach((input) => setRegisterFieldError(input, true));
    if (duplicateAccountInput) {
      showRegisterAccountAlreadyExists();
    }
    errors[0]?.focus();
    return;
  }

  storeLoginCredentials(account, password);
  setCurrentAccount(account);
  ensureUserStats(account);

  if (loginAccountInput) {
    loginAccountInput.value = account;
  }
  if (loginPasswordInput) {
    loginPasswordInput.value = password;
  }
  setScreen("profile");
}

function setScreen(screen, options = {}) {
  const nextScreen = Array.from(screenNodes).find(
    (node) => node.dataset.screen === screen
  );

  if (!nextScreen) {
    return;
  }

  if (screen !== "register") {
    hideRegisterAlert({ restoreFocus: false });
  }

  if (screen === "quest") {
    renderQuestSubtitleName();
    renderQuestUserStats();
  }

  if (screen === "clothes") {
    loadSavedClothesSelection();
    renderClothesWallet();
    renderClothesProducts();
  }

  if (screen === "circle") {
    ensureFriendState();
    renderCircleFriendRequestBadge();
    renderCircleOwnId();
  }

  const activeScreen = qs(".scene.is-active");
  const immediate = Boolean(options.immediate);

  clearTimeout(screenTransitionTimer);

  screenNodes.forEach((node) => {
    if (node !== activeScreen && node !== nextScreen) {
      node.classList.remove("is-active", "is-entering", "is-leaving");
    }
  });

  if (immediate || !activeScreen || activeScreen === nextScreen) {
    screenNodes.forEach((node) => {
      const isTarget = node === nextScreen;
      node.classList.toggle("is-active", isTarget);
      node.classList.remove("is-entering", "is-leaving");
    });
    syncSceneRuntime(screen);
    if (screen === "rewarding") {
      prepareRewardingScreen();
      triggerRewardingConfettiBurst();
    }
    return;
  }

  activeScreen.classList.remove("is-active");
  activeScreen.classList.add("is-leaving");

  nextScreen.classList.add("is-active", "is-entering");

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      nextScreen.classList.remove("is-entering");
    });
  });

  syncSceneRuntime(screen);
  if (screen === "rewarding") {
    prepareRewardingScreen();
    window.setTimeout(triggerRewardingConfettiBurst, 180);
  }

  screenTransitionTimer = window.setTimeout(() => {
    activeScreen.classList.remove("is-leaving");
    nextScreen.classList.remove("is-entering");
  }, SCREEN_TRANSITION_MS + 60);
}

function getActiveScreen() {
  return qs(".scene.is-active")?.dataset.screen || null;
}

function getInitialScreen() {
  const params = new URLSearchParams(window.location.search);
  const requestedScreen = params.get("screen");
  const versionHint = params.get("v") || "";
  const availableScreens = new Set(
    Array.from(screenNodes).map((node) => node.dataset.screen)
  );

  if (availableScreens.has(requestedScreen)) {
    return requestedScreen;
  }

  if (versionHint.startsWith("circle-post")) {
    return "circle-post";
  }

  if (versionHint.startsWith("circle-chat")) {
    return "circle-chat";
  }

  if (versionHint.startsWith("clothes")) {
    return "clothes";
  }

  return "login";
}

function setRegisterMode(mode) {
  if (!registerCard) {
    return;
  }

  registerCard.dataset.mode = mode;

  registerTabButtons.forEach((button) => {
    const isActive = button.dataset.registerModeTarget === mode;

    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", String(isActive));
    button.tabIndex = isActive ? 0 : -1;
  });

  registerPanels.forEach((panel) => {
    const isActive = panel.id === `register-panel-${mode}`;

    panel.classList.toggle("is-active", isActive);
    panel.setAttribute("aria-hidden", String(!isActive));
  });
}

function setQuestIntensity(intensity) {
  if (!questCard) {
    return;
  }

  currentQuestIntensity = intensity;
  questCard.dataset.intensity = intensity;

  questIntensityButtons.forEach((button) => {
    const isActive = button.dataset.questIntensity === intensity;
    button.setAttribute("aria-checked", String(isActive));
  });
}

function resetQuestTilt() {
  if (!questCard) {
    return;
  }

  questCard.classList.remove("is-tilting");
  questCard.style.setProperty("--quest-tilt-x", "0deg");
  questCard.style.setProperty("--quest-tilt-y", "0deg");
}

function triggerQuestCharacterAnimation() {
  if (!questCharacter || !questBubble) {
    return;
  }

  clearTimeout(questCharacterTimer);
  questCharacter.classList.remove("is-walking");
  questBubble.classList.remove("is-visible");

  void questCharacter.offsetWidth;

  questCharacter.classList.add("is-walking");
  questBubble.classList.add("is-visible");

  questCharacterTimer = window.setTimeout(() => {
    questCharacter.classList.remove("is-walking");
    questBubble.classList.remove("is-visible");
  }, 2200);
}

function setClothesTab(mode) {
  if (!clothesScene) {
    return;
  }

  currentClothesTab = mode;
  clothesScene.dataset.mode = mode;

  clothesTabButtons.forEach((button) => {
    const isActive = button.dataset.clothesTab === mode;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", String(isActive));
    button.tabIndex = isActive ? 0 : -1;
  });

  clothesPanels.forEach((panel) => {
    const isActive = panel.dataset.clothesPanel === mode;
    panel.classList.toggle("is-active", isActive);
    panel.hidden = !isActive;
  });
}

function renderClothesSelection() {
  const selectedHeadwear = clothesSelection.headwear;
  const selectedOutfit = clothesSelection.outfit;
  const hasHeadwear = Boolean(selectedHeadwear);
  const hasOutfit = Boolean(selectedOutfit);
  const selectedHeadwearButton = clothesItemButtons.find(
    (button) => button.dataset.clothesId === selectedHeadwear
  );
  const selectedOutfitButton = clothesItemButtons.find(
    (button) => button.dataset.clothesId === selectedOutfit
  );
  const selectedHeadwearBodySrc = selectedHeadwearButton?.dataset.bodySrc || "";

  clothesItemButtons.forEach((button) => {
    const slot = button.dataset.clothesSlot;
    const id = button.dataset.clothesId;
    const isSelected = clothesSelection[slot] === id;
    button.classList.toggle("is-selected", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
    button.classList.toggle("is-owned", isClothesOwned(id));
  });

  clothesProductNodes.forEach((product) => {
    const id = product.dataset.clothesProduct || "";
    const isSelected = Object.values(clothesSelection).includes(id);
    product.classList.toggle("is-selected", isSelected);
  });

  if (clothesAvatar) {
    clothesAvatar.dataset.headwearSelected = String(hasHeadwear);
    clothesAvatar.dataset.outfitSelected = String(hasOutfit);
  }

  if (clothesAvatarBody) {
    const defaultBodySrc =
      clothesAvatarBody.dataset.clothesBodyDefaultSrc || "./assets/clothes-ip-base.png";
    clothesAvatarBody.src = selectedHeadwearBodySrc || defaultBodySrc;
  }

  if (clothesPreviewHeadwear) {
    if (selectedHeadwear && !selectedHeadwearBodySrc) {
      clothesPreviewHeadwear.src = selectedHeadwearButton?.dataset.previewSrc || "";
      clothesPreviewHeadwear.hidden = false;
      clothesPreviewHeadwear.alt = selectedHeadwearButton?.dataset.itemName || "Selected headwear";
      clothesPreviewHeadwear.parentElement?.classList.add("is-visible");
    } else {
      clothesPreviewHeadwear.removeAttribute("src");
      clothesPreviewHeadwear.hidden = true;
      clothesPreviewHeadwear.alt = "";
      clothesPreviewHeadwear.parentElement?.classList.remove("is-visible");
    }
  }

  if (clothesPreviewOutfit) {
    if (selectedOutfit) {
      clothesPreviewOutfit.src = selectedOutfitButton?.dataset.previewSrc || "";
      clothesPreviewOutfit.hidden = false;
      clothesPreviewOutfit.alt = selectedOutfitButton?.dataset.itemName || "Selected outfit";
      clothesPreviewOutfit.parentElement?.classList.add("is-visible");
    } else {
      clothesPreviewOutfit.removeAttribute("src");
      clothesPreviewOutfit.hidden = true;
      clothesPreviewOutfit.alt = "";
      clothesPreviewOutfit.parentElement?.classList.remove("is-visible");
    }
  }

  updateClothesPurchaseLabel();
}

function setClothesItem(button) {
  const slot = button?.dataset.clothesSlot;
  const id = button?.dataset.clothesId;

  if (!slot || !id) {
    return;
  }

  hideClothesNotice();
  clothesSaveFeedback = false;
  if (clothesSelection[slot] === id) {
    activeClothesItemId = null;
    clothesSelection[slot] = null;
  } else {
    activeClothesItemId = id;
    clothesSelection[slot] = id;
  }
  renderClothesSelection();
}

function setMovement(value) {
  currentMovement = value;

  if (clothesAvatar) {
    clothesAvatar.dataset.movement = value;
  }

  movementOptionButtons.forEach((button) => {
    const isActive = button.dataset.movementOption === value;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-checked", String(isActive));
  });
}

function clampQuestSideTabReveal(value) {
  return Math.max(0, Math.min(QUEST_SIDE_TAB_WIDTH, value));
}

function getSideTabState(screen) {
  return sideTabStates.get(screen) || null;
}

function applySideTabReveal(screen, reveal) {
  const state = getSideTabState(screen);

  if (!state) {
    return;
  }

  state.reveal = clampQuestSideTabReveal(reveal);
  state.node.style.setProperty(
    "--quest-side-tab-reveal",
    `${state.reveal}px`
  );
}

function setSideTabOpen(screen, isOpen) {
  const state = getSideTabState(screen);

  if (!state) {
    return;
  }

  state.isOpen = Boolean(isOpen);
  applySideTabReveal(screen, state.isOpen ? QUEST_SIDE_TAB_WIDTH : 0);
  state.node.classList.toggle("is-open", state.isOpen);
}

function resetSideTab(screen) {
  const state = getSideTabState(screen);

  if (!state) {
    return;
  }

  state.pointerId = null;
  state.startX = 0;
  state.startReveal = state.isOpen
    ? QUEST_SIDE_TAB_WIDTH
    : 0;
  state.node.classList.remove("is-dragging");
}

function closeAllSideTabs() {
  sideTabStates.forEach((state) => {
    setSideTabOpen(state.screen, false);
    resetSideTab(state.screen);
  });
}

function closeCircleDetail() {
  if (getActiveScreen() !== "circle-post") {
    return;
  }

  setScreen("circle");
}

function openCircleChat() {
  setScreen("circle-chat");
}

function closeCircleChat() {
  if (getActiveScreen() !== "circle-chat") {
    return;
  }

  setScreen("circle");
}

function openCircleDetail(button) {
  if (!button) {
    return;
  }

  if (circlePostDetailTitle) {
    circlePostDetailTitle.textContent = button.dataset.postTitle || "Post";
  }

  if (circlePostDetailCaption) {
    circlePostDetailCaption.textContent = button.dataset.postCaption || "";
  }

  if (circlePostDetailAvatar) {
    circlePostDetailAvatar.src =
      button.dataset.postDetailAvatar || "./assets/circle-detail-leo-avatar.png";
  }

  if (circlePostDetailImage) {
    circlePostDetailImage.src =
      button.dataset.postDetailImage ||
      button.dataset.postImage ||
      "./assets/circle-detail-leo-post.png";
    circlePostDetailImage.alt = button.dataset.postTitle
      ? `${button.dataset.postTitle} post detail`
      : "Post detail";
  }

  setScreen("circle-post");
}

function setCircleSticker(button) {
  if (!button) {
    return;
  }

  currentCircleSticker = button;

  circlePostStickerButtons.forEach((stickerButton) => {
    const isActive = stickerButton === button;
    stickerButton.classList.toggle("is-active", isActive);
    stickerButton.setAttribute("aria-pressed", String(isActive));
  });

}

function createCircleStickerDragGhost(button) {
  const sourceImage = button.querySelector("img");
  const ghost = document.createElement("img");

  ghost.className = "circle-post-sticker-drag-ghost";
  ghost.src = button.dataset.stickerSrc || sourceImage?.src || "";
  ghost.alt = "";
  ghost.setAttribute("aria-hidden", "true");
  document.body.appendChild(ghost);

  return ghost;
}

function moveCircleStickerDragGhost(x, y) {
  if (!circleStickerDrag?.ghost) {
    return;
  }

  circleStickerDrag.ghost.style.left = `${x}px`;
  circleStickerDrag.ghost.style.top = `${y}px`;
}

function placeCircleSticker(button, clientX, clientY) {
  if (!circlePostDropzone || !circlePostStickersLayer || !button) {
    return;
  }

  const rect = circlePostDropzone.getBoundingClientRect();

  if (
    clientX < rect.left ||
    clientX > rect.right ||
    clientY < rect.top ||
    clientY > rect.bottom
  ) {
    return;
  }

  const placedSticker = document.createElement("img");
  const xPercent = ((clientX - rect.left) / rect.width) * 100;
  const yPercent = ((clientY - rect.top) / rect.height) * 100;

  placedSticker.className = "circle-post-detail-card__placed-sticker";
  placedSticker.src = button.dataset.stickerSrc || "";
  placedSticker.alt = button.dataset.stickerName || "Sticker";
  placedSticker.style.left = `${xPercent}%`;
  placedSticker.style.top = `${yPercent}%`;
  circlePostStickersLayer.appendChild(placedSticker);
}

function startCircleStickerDrag(button, event) {
  if (!button || event.button !== 0) {
    return;
  }

  setCircleSticker(button);
  button.setPointerCapture?.(event.pointerId);
  circleStickerDrag = {
    button,
    ghost: createCircleStickerDragGhost(button),
    pointerId: event.pointerId,
  };
  moveCircleStickerDragGhost(event.clientX, event.clientY);
  document.body.classList.add("is-dragging-circle-sticker");
  event.preventDefault();
}

function updateCircleStickerDrag(button, event) {
  if (!circleStickerDrag || circleStickerDrag.pointerId !== event.pointerId) {
    return;
  }

  moveCircleStickerDragGhost(event.clientX, event.clientY);
}

function endCircleStickerDrag(button, event) {
  if (!circleStickerDrag || circleStickerDrag.pointerId !== event.pointerId) {
    return;
  }

  placeCircleSticker(circleStickerDrag.button, event.clientX, event.clientY);
  circleStickerDrag.ghost?.remove();
  button.releasePointerCapture?.(event.pointerId);
  circleStickerDrag = null;
  document.body.classList.remove("is-dragging-circle-sticker");
}

function triggerCircleCheer(button) {
  const card = button?.closest(".circle-post-card");
  const overlay = card?.querySelector("[data-circle-cheer-overlay]");
  const symbol = button?.dataset.circleCheerSymbol || "👍";

  if (!card || !overlay) {
    return;
  }

  card.querySelectorAll(".circle-post-card__cheer-symbol, .circle-post-card__cheer-burst").forEach((node) => {
    node.textContent = symbol;
  });

  clearTimeout(circleCheerTimers.get(overlay));
  overlay.classList.remove("is-active");
  void overlay.offsetWidth;
  overlay.classList.add("is-active");

  const timer = window.setTimeout(() => {
    overlay.classList.remove("is-active");
  }, 760);

  circleCheerTimers.set(overlay, timer);
}

function openCircleFriendModal(modal) {
  if (!modal) {
    return;
  }

  modal.hidden = false;
  modal.setAttribute("aria-hidden", "false");
  modal.classList.add("is-visible");
}

function closeCircleFriendModal(modal) {
  if (!modal) {
    return;
  }

  modal.classList.remove("is-visible");
  modal.setAttribute("aria-hidden", "true");
  modal.hidden = true;
}

function getFriendStatusText(user) {
  return user.online ? "Online" : "Offline";
}

function renderCircleFriendRequestBadge(account = getCurrentAccount()) {
  if (!circleRequestBadge) {
    return;
  }

  const hasPendingRequests = getIncomingFriendRequests(account).length > 0;
  circleRequestBadge.hidden = !hasPendingRequests;
}

function renderCircleOwnId(account = getCurrentAccount()) {
  const currentUser = getCurrentFriendUser(account || JIMMY_ACCOUNT);
  const ownId = currentUser?.id || "1000";

  if (circleOwnIdValue) {
    circleOwnIdValue.textContent = ownId;
  }

  if (circleOwnIdAvatar && currentUser?.avatar) {
    circleOwnIdAvatar.src = currentUser.avatar;
  }

  if (circleOwnIdButton) {
    circleOwnIdButton.setAttribute("aria-label", `My ID is ${ownId}`);
  }
}

function renderCircleFriendSearchResult(user, query) {
  if (!circleFriendSearchResult) {
    return;
  }

  const state = ensureFriendState();
  const currentUser = getCurrentFriendUser();

  if (!query) {
    circleFriendSearchResult.innerHTML = `<p class="circle-friend-empty">Enter a friend ID to search.</p>`;
    return;
  }

  if (!user || !currentUser) {
    circleFriendSearchResult.innerHTML = `<p class="circle-friend-empty">No user found for ID ${query}.</p>`;
    return;
  }

  const isSelf = user.id === currentUser.id;
  const isFriend = areFriends(currentUser.id, user.id, state);
  const hasPendingRequest = Boolean(getPendingFriendRequest(currentUser.id, user.id, state));
  const hasIncomingRequest = Boolean(getPendingFriendRequest(user.id, currentUser.id, state));
  const buttonLabel = isSelf
    ? "You"
    : isFriend
      ? "Added"
      : hasPendingRequest
        ? "Requested"
        : hasIncomingRequest
          ? "Pending"
          : "Add";
  const buttonDisabled = isSelf || isFriend || hasPendingRequest || hasIncomingRequest;
  const statusClass = user.online
    ? "circle-friend-result__status"
    : "circle-friend-result__status circle-friend-result__status--offline";

  circleFriendSearchResult.innerHTML = `
    <div class="circle-friend-result">
      <img class="circle-friend-result__avatar" src="${user.avatar}" alt="" aria-hidden="true" />
      <div>
        <span class="circle-friend-result__name">${user.name}</span>
        <span class="circle-friend-result__meta">ID ${user.id} · <span class="${statusClass}">${getFriendStatusText(user)}</span></span>
      </div>
      <button class="circle-friend-modal__button" type="button" data-circle-friend-add="${user.id}" ${buttonDisabled ? "disabled" : ""}>${buttonLabel}</button>
    </div>
  `;
}

function searchCircleFriend() {
  const query = circleFriendSearchInput?.value.trim() || "";
  const state = ensureFriendState();
  const user = Object.values(state.users).find((friendUser) => friendUser.id === query);

  renderCircleFriendSearchResult(user, query);
  openCircleFriendModal(circleFriendSearchModal);
}

function sendCircleFriendRequest(targetId) {
  const state = ensureFriendState();
  const currentUser = getCurrentFriendUser();
  const targetUser = state.users[targetId];

  if (!currentUser || !targetUser || currentUser.id === targetId) {
    return;
  }

  if (
    areFriends(currentUser.id, targetId, state) ||
    getPendingFriendRequest(currentUser.id, targetId, state) ||
    getPendingFriendRequest(targetId, currentUser.id, state)
  ) {
    renderCircleFriendSearchResult(targetUser, targetId);
    return;
  }

  state.requests.push({
    id: `${currentUser.id}-${targetId}-${Date.now()}`,
    fromId: currentUser.id,
    toId: targetId,
    status: "pending",
    createdAt: new Date().toISOString(),
  });

  storeFriendState(state);
  renderCircleFriendSearchResult(targetUser, targetId);
  renderCircleFriendRequestBadge();
}

function renderCircleFriendRequests() {
  if (!circleFriendRequestsList) {
    return;
  }

  const state = ensureFriendState();
  const requests = getIncomingFriendRequests();

  if (requests.length === 0) {
    circleFriendRequestsList.innerHTML = `<p class="circle-friend-empty">No friend requests yet.</p>`;
    return;
  }

  circleFriendRequestsList.innerHTML = requests
    .map((request) => {
      const user = state.users[request.fromId];
      const statusClass = user?.online
        ? "circle-friend-request__status"
        : "circle-friend-request__status circle-friend-request__status--offline";

      return `
        <div class="circle-friend-request">
          <img class="circle-friend-request__avatar" src="${user?.avatar || "./assets/circle-avatar-jimmy.png"}" alt="" aria-hidden="true" />
          <div>
            <span class="circle-friend-request__name">${user?.name || "Unknown"}</span>
            <span class="circle-friend-request__meta">ID ${user?.id || request.fromId} · <span class="${statusClass}">${getFriendStatusText(user || { online: false })}</span></span>
          </div>
          <div class="circle-friend-request__actions">
            <button class="circle-friend-request__button" type="button" data-circle-friend-accept="${request.id}">Accept</button>
            <button class="circle-friend-request__button circle-friend-request__button--reject" type="button" data-circle-friend-reject="${request.id}">Reject</button>
          </div>
        </div>
      `;
    })
    .join("");
}

function respondToCircleFriendRequest(requestId, accepted) {
  const state = ensureFriendState();
  const request = state.requests.find((item) => item.id === requestId);

  if (!request || request.status !== "pending") {
    return;
  }

  request.status = accepted ? "accepted" : "rejected";
  request.updatedAt = new Date().toISOString();

  if (accepted) {
    state.friendships[getFriendKey(request.fromId, request.toId)] = {
      userIds: [request.fromId, request.toId],
      createdAt: new Date().toISOString(),
    };
  }

  storeFriendState(state);
  renderCircleFriendRequests();
  renderCircleFriendRequestBadge();
}

function toggleCircleCheer(button) {
  const card = button?.closest(".circle-post-card");
  const overlay = card?.querySelector("[data-circle-cheer-overlay]");
  const isLiked = button.classList.toggle("is-liked");
  const symbol = button?.dataset.circleCheerSymbol || "👍";
  const likedLabel = button?.dataset.circleCheerLabel || "Great Job!";

  button.setAttribute("aria-pressed", String(isLiked));

  if (isLiked) {
    button.textContent = `${symbol} ${likedLabel}`;
    triggerCircleCheer(button);
    return;
  }

  button.textContent = `${symbol} Like`;

  if (overlay) {
    clearTimeout(circleCheerTimers.get(overlay));
    overlay.classList.remove("is-active");
  }
}

function resetReportSyncFeedback() {
  clearTimeout(reportSyncTimer);

  if (reportSyncButton) {
    reportSyncButton.classList.remove("is-success");
  }

  if (reportSyncLabel) {
    reportSyncLabel.textContent = "Sync to Doctor";
  }

  if (reportSyncToast) {
    reportSyncToast.classList.remove("is-visible");
  }
}

function createTrainingPoseRuntime() {
  return {
    state: "idle",
    sessionToken: 0,
    stream: null,
    pose: null,
    rafId: 0,
    processingFrame: false,
    lastFrameTimestamp: 0,
    validFrameStreak: 0,
    passHoldMs: 0,
    issueCounts: Object.fromEntries(
      TRAINING_POSE_ISSUE_PRIORITY.map((issue) => [issue, 0])
    ),
    lastStableIssue: "no_person_detected",
    candidateFrontSide: null,
    candidateFrontSideCount: 0,
    stableFrontSide: null,
    didPass: false,
    lastLandmarks: null,
  };
}

function setTrainingFeedbackMessage(messageKey) {
  if (!trainingFeedbackNode) {
    return;
  }

  trainingFeedbackNode.textContent =
    TRAINING_FEEDBACK_MESSAGES[messageKey] || TRAINING_FEEDBACK_MESSAGES.camera_loading;

  if (trainingHintNode) {
    trainingHintNode.classList.toggle(
      "is-visible",
      TRAINING_HINT_VISIBLE_MESSAGE_KEYS.has(messageKey)
    );
  }
}

function setTrainingStatusMessage(state) {
  if (!trainingCameraStatus) {
    return;
  }

  trainingCameraStatus.textContent =
    TRAINING_STATUS_MESSAGES[state] || TRAINING_STATUS_MESSAGES.idle;
}

function setTrainingErrorStatus(messageKey) {
  if (!trainingCameraStatus) {
    return;
  }

  trainingCameraStatus.textContent =
    TRAINING_ERROR_STATUS_MESSAGES[messageKey] || TRAINING_STATUS_MESSAGES.error;
}

function setTrainingPoseState(state) {
  trainingPoseRuntime.state = state;

  if (trainingCameraLayer) {
    trainingCameraLayer.dataset.trainingState = state;
  }

  if (trainingCameraAction) {
    trainingCameraAction.disabled =
      state === "requesting_permission" || state === "loading";
    trainingCameraAction.textContent =
      state === "tracking" || state === "passed"
        ? "Restart Camera"
        : "Enable Camera";
  }

  setTrainingStatusMessage(state);
}

function updateTrainingPassMeter() {
  if (!trainingPassMeter) {
    return;
  }

  const holdSeconds = Math.min(
    TRAINING_POSE_PASS_SECONDS,
    trainingPoseRuntime.passHoldMs / 1000
  );

  trainingPassMeter.textContent =
    trainingPoseRuntime.didPass
      ? "Hold complete 5.0 / 5.0s"
      : `Hold ${holdSeconds.toFixed(1)} / ${TRAINING_POSE_PASS_SECONDS.toFixed(1)}s`;
}

function resetTrainingPoseCanvas() {
  if (!trainingPoseCanvas) {
    return;
  }

  const context = trainingPoseCanvas.getContext("2d");
  if (!context) {
    return;
  }

  context.clearRect(0, 0, trainingPoseCanvas.width, trainingPoseCanvas.height);
}

function resetTrainingPoseUi() {
  trainingPoseRuntime.validFrameStreak = 0;
  trainingPoseRuntime.passHoldMs = 0;
  trainingPoseRuntime.lastStableIssue = "no_person_detected";
  trainingPoseRuntime.didPass = false;
  trainingPoseRuntime.lastLandmarks = null;
  trainingPoseRuntime.candidateFrontSide = null;
  trainingPoseRuntime.candidateFrontSideCount = 0;
  trainingPoseRuntime.stableFrontSide = null;
  trainingPoseRuntime.issueCounts = Object.fromEntries(
    TRAINING_POSE_ISSUE_PRIORITY.map((issue) => [issue, 0])
  );
  resetTrainingPoseCanvas();
  setTrainingPoseState("idle");
  setTrainingFeedbackMessage("camera_permission_prompt");
  updateTrainingPassMeter();
}

function getPoseLandmark(landmarks, index) {
  const landmark = landmarks?.[index];

  if (!landmark || (landmark.visibility ?? 1) < TRAINING_POSE_CONFIDENCE_THRESHOLD) {
    return null;
  }

  return landmark;
}

function getAngleDegrees(a, b, c) {
  if (!a || !b || !c) {
    return 0;
  }

  const abX = a.x - b.x;
  const abY = a.y - b.y;
  const cbX = c.x - b.x;
  const cbY = c.y - b.y;
  const dot = abX * cbX + abY * cbY;
  const magnitude = Math.hypot(abX, abY) * Math.hypot(cbX, cbY);

  if (!magnitude) {
    return 0;
  }

  const normalized = Math.min(1, Math.max(-1, dot / magnitude));
  return (Math.acos(normalized) * 180) / Math.PI;
}

function getMidpoint(a, b) {
  if (!a || !b) {
    return null;
  }

  return {
    x: (a.x + b.x) / 2,
    y: (a.y + b.y) / 2,
  };
}

function determineTrainingFrontSide(leftKneeAngle, rightKneeAngle) {
  const directChoice =
    leftKneeAngle <= rightKneeAngle ? "left" : "right";

  if (trainingPoseRuntime.candidateFrontSide !== directChoice) {
    trainingPoseRuntime.candidateFrontSide = directChoice;
    trainingPoseRuntime.candidateFrontSideCount = 1;
  } else {
    trainingPoseRuntime.candidateFrontSideCount += 1;
  }

  if (trainingPoseRuntime.candidateFrontSideCount >= 4) {
    trainingPoseRuntime.stableFrontSide = directChoice;
  }

  return trainingPoseRuntime.stableFrontSide || directChoice;
}

function evaluateWarriorPose(landmarks) {
  const leftShoulder = getPoseLandmark(
    landmarks,
    TRAINING_POSE_LANDMARKS.leftShoulder
  );
  const rightShoulder = getPoseLandmark(
    landmarks,
    TRAINING_POSE_LANDMARKS.rightShoulder
  );
  const leftElbow = getPoseLandmark(landmarks, TRAINING_POSE_LANDMARKS.leftElbow);
  const rightElbow = getPoseLandmark(landmarks, TRAINING_POSE_LANDMARKS.rightElbow);
  const leftWrist = getPoseLandmark(landmarks, TRAINING_POSE_LANDMARKS.leftWrist);
  const rightWrist = getPoseLandmark(landmarks, TRAINING_POSE_LANDMARKS.rightWrist);
  const leftHip = getPoseLandmark(landmarks, TRAINING_POSE_LANDMARKS.leftHip);
  const rightHip = getPoseLandmark(landmarks, TRAINING_POSE_LANDMARKS.rightHip);
  const leftKnee = getPoseLandmark(landmarks, TRAINING_POSE_LANDMARKS.leftKnee);
  const rightKnee = getPoseLandmark(landmarks, TRAINING_POSE_LANDMARKS.rightKnee);
  const leftAnkle = getPoseLandmark(landmarks, TRAINING_POSE_LANDMARKS.leftAnkle);
  const rightAnkle = getPoseLandmark(landmarks, TRAINING_POSE_LANDMARKS.rightAnkle);

  const requiredPoints = [
    leftShoulder,
    rightShoulder,
    leftElbow,
    rightElbow,
    leftWrist,
    rightWrist,
    leftHip,
    rightHip,
    leftKnee,
    rightKnee,
    leftAnkle,
    rightAnkle,
  ];

  if (requiredPoints.some((point) => !point)) {
    return {
      isPoseValid: false,
      primaryIssue: "no_person_detected",
      issues: ["no_person_detected"],
      confidence: 0,
    };
  }

  const leftKneeAngle = getAngleDegrees(leftHip, leftKnee, leftAnkle);
  const rightKneeAngle = getAngleDegrees(rightHip, rightKnee, rightAnkle);
  const leftElbowAngle = getAngleDegrees(leftShoulder, leftElbow, leftWrist);
  const rightElbowAngle = getAngleDegrees(rightShoulder, rightElbow, rightWrist);
  const frontSide = determineTrainingFrontSide(leftKneeAngle, rightKneeAngle);
  const frontHip = frontSide === "left" ? leftHip : rightHip;
  const frontKnee = frontSide === "left" ? leftKnee : rightKnee;
  const frontAnkle = frontSide === "left" ? leftAnkle : rightAnkle;
  const frontKneeAngle = frontSide === "left" ? leftKneeAngle : rightKneeAngle;
  const shouldersMid = getMidpoint(leftShoulder, rightShoulder);
  const hipsMid = getMidpoint(leftHip, rightHip);
  const issues = [];

  if (
    frontKneeAngle > TRAINING_POSE_FRONT_KNEE_MAX_DEGREES ||
    frontKneeAngle < TRAINING_POSE_FRONT_KNEE_MIN_DEGREES ||
    Math.abs(frontKnee.x - frontAnkle.x) > TRAINING_POSE_FRONT_KNEE_OFFSET_LIMIT ||
    Math.abs(frontKnee.x - frontHip.x) < 0.03
  ) {
    issues.push("bend_front_knee");
  }

  if (
    Math.abs(leftWrist.y - leftShoulder.y) > TRAINING_POSE_ARM_LEVEL_TOLERANCE ||
    Math.abs(rightWrist.y - rightShoulder.y) > TRAINING_POSE_ARM_LEVEL_TOLERANCE
  ) {
    issues.push("raise_arms_level");
  }

  if (
    leftElbowAngle < TRAINING_POSE_ARM_STRAIGHT_MIN_DEGREES ||
    rightElbowAngle < TRAINING_POSE_ARM_STRAIGHT_MIN_DEGREES
  ) {
    issues.push("straighten_arms");
  }

  if (
    !shouldersMid ||
    !hipsMid ||
    Math.abs(shouldersMid.x - hipsMid.x) > TRAINING_POSE_TORSO_TILT_LIMIT
  ) {
    issues.push("keep_torso_upright");
  }

  const primaryIssue = TRAINING_POSE_ISSUE_PRIORITY.find((issue) =>
    issues.includes(issue)
  ) || null;
  const confidence =
    requiredPoints.reduce(
      (sum, point) => sum + Math.max(point.visibility ?? 1, TRAINING_POSE_CONFIDENCE_THRESHOLD),
      0
    ) / requiredPoints.length;

  return {
    isPoseValid: issues.length === 0,
    primaryIssue,
    issues,
    confidence,
  };
}

function smoothTrainingIssue(nextIssue) {
  TRAINING_POSE_ISSUE_PRIORITY.forEach((issue) => {
    trainingPoseRuntime.issueCounts[issue] =
      issue === nextIssue ? trainingPoseRuntime.issueCounts[issue] + 1 : 0;
  });

  const stableIssue = TRAINING_POSE_ISSUE_PRIORITY.find(
    (issue) => trainingPoseRuntime.issueCounts[issue] >= TRAINING_POSE_ISSUE_STREAK_FRAMES
  );

  if (stableIssue) {
    trainingPoseRuntime.lastStableIssue = stableIssue;
  }

  return trainingPoseRuntime.lastStableIssue;
}

function drawTrainingPose(landmarks, evaluation) {
  if (!trainingPoseCanvas) {
    return;
  }

  const context = trainingPoseCanvas.getContext("2d");
  if (!context) {
    return;
  }

  context.clearRect(0, 0, trainingPoseCanvas.width, trainingPoseCanvas.height);

  if (!landmarks?.length) {
    context.save();
    context.strokeStyle = "rgba(94, 70, 45, 0.16)";
    context.lineWidth = 4;
    context.setLineDash([16, 14]);
    context.strokeRect(92, 44, 456, 342);
    context.restore();
    return;
  }

  const project = (landmark) => ({
    x: (1 - landmark.x) * trainingPoseCanvas.width,
    y: landmark.y * trainingPoseCanvas.height,
  });

  context.save();
  context.lineCap = "round";
  context.lineJoin = "round";
  context.strokeStyle = evaluation.isPoseValid ? "#70c92c" : "#5fb0ff";
  context.lineWidth = 8;

  TRAINING_POSE_SKELETON_CONNECTIONS.forEach(([startIndex, endIndex]) => {
    const start = landmarks[startIndex];
    const end = landmarks[endIndex];

    if (
      !start ||
      !end ||
      (start.visibility ?? 1) < 0.35 ||
      (end.visibility ?? 1) < 0.35
    ) {
      return;
    }

    const from = project(start);
    const to = project(end);
    context.beginPath();
    context.moveTo(from.x, from.y);
    context.lineTo(to.x, to.y);
    context.stroke();
  });

  landmarks.forEach((landmark, index) => {
    if ((landmark.visibility ?? 1) < 0.45) {
      return;
    }

    const point = project(landmark);
    context.fillStyle =
      index >= 23 ? "#ff9e29" : evaluation.isPoseValid ? "#70c92c" : "#6b63ff";
    context.beginPath();
    context.arc(point.x, point.y, 7, 0, Math.PI * 2);
    context.fill();
  });

  context.restore();
}

function applyTrainingEvaluation(evaluation, timestamp) {
  const delta = trainingPoseRuntime.lastFrameTimestamp
    ? timestamp - trainingPoseRuntime.lastFrameTimestamp
    : 0;
  trainingPoseRuntime.lastFrameTimestamp = timestamp;

  if (evaluation.primaryIssue === "no_person_detected") {
    trainingPoseRuntime.validFrameStreak = 0;
    trainingPoseRuntime.passHoldMs = 0;
    smoothTrainingIssue("no_person_detected");
    setTrainingPoseState("no_person");
    setTrainingFeedbackMessage("no_person_detected");
    updateTrainingPassMeter();
    return;
  }

  if (evaluation.isPoseValid) {
    trainingPoseRuntime.validFrameStreak += 1;
    if (trainingPoseRuntime.validFrameStreak >= TRAINING_POSE_VALID_STREAK_FRAMES) {
      trainingPoseRuntime.passHoldMs += delta;
      trainingPoseRuntime.lastStableIssue = "great_job_hold_it";
      setTrainingFeedbackMessage("great_job_hold_it");
    }
  } else {
    trainingPoseRuntime.validFrameStreak = 0;
    trainingPoseRuntime.passHoldMs = 0;
    const stableIssue = smoothTrainingIssue(evaluation.primaryIssue);
    setTrainingFeedbackMessage(stableIssue);
  }

  setTrainingPoseState("tracking");
  updateTrainingPassMeter();

  if (
    !trainingPoseRuntime.didPass &&
    trainingPoseRuntime.passHoldMs >= TRAINING_POSE_PASS_SECONDS * 1000
  ) {
    completeTrainingPoseSuccess();
  }
}

function handleTrainingPoseResults(results) {
  if (getActiveScreen() !== "training" || trainingPoseRuntime.didPass) {
    return;
  }

  const landmarks = results?.poseLandmarks || null;
  const evaluation = evaluateWarriorPose(landmarks);
  trainingPoseRuntime.lastLandmarks = landmarks;
  drawTrainingPose(landmarks, evaluation);
  applyTrainingEvaluation(evaluation, performance.now());
}

async function startTrainingPoseSession() {
  if (!trainingScene || !trainingPoseVideo) {
    return;
  }

  stopTrainingPoseSession();
  resetTrainingPoseUi();
  setTrainingPoseState("requesting_permission");

  const sessionToken = trainingPoseRuntime.sessionToken + 1;
  trainingPoseRuntime.sessionToken = sessionToken;

  try {
    if (!window.isSecureContext) {
      throw new Error("Secure context required");
    }

    if (!navigator.mediaDevices?.getUserMedia) {
      throw new Error("getUserMedia unsupported");
    }

    if (!window.Pose) {
      throw new Error("Pose library unavailable");
    }

    const stream = await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: {
        facingMode: "user",
        width: { ideal: TRAINING_POSE_FRAME_WIDTH },
        height: { ideal: TRAINING_POSE_FRAME_HEIGHT },
        frameRate: { ideal: 24, max: 30 },
      },
    });

    if (trainingPoseRuntime.sessionToken !== sessionToken) {
      stream.getTracks().forEach((track) => track.stop());
      return;
    }

    trainingPoseRuntime.stream = stream;
    trainingPoseVideo.srcObject = stream;
    trainingPoseVideo.muted = true;
    setTrainingPoseState("loading");
    setTrainingFeedbackMessage("camera_loading");

    await trainingPoseVideo.play();

    const pose = new window.Pose({
      locateFile: (file) =>
        `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`,
    });

    pose.setOptions({
      modelComplexity: 1,
      smoothLandmarks: true,
      enableSegmentation: false,
      minDetectionConfidence: 0.55,
      minTrackingConfidence: 0.55,
    });
    pose.onResults(handleTrainingPoseResults);

    if (trainingPoseRuntime.sessionToken !== sessionToken) {
      pose.close();
      return;
    }

    trainingPoseRuntime.pose = pose;
    trainingPoseRuntime.lastFrameTimestamp = 0;
    setTrainingPoseState("tracking");
    if (!trainingTickTimer) {
      startTrainingTimer();
    }

    const step = async () => {
      if (
        trainingPoseRuntime.sessionToken !== sessionToken ||
        getActiveScreen() !== "training" ||
        !trainingPoseRuntime.pose
      ) {
        return;
      }

      if (
        !trainingPoseRuntime.processingFrame &&
        trainingPoseVideo.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA
      ) {
        trainingPoseRuntime.processingFrame = true;
        try {
          await trainingPoseRuntime.pose.send({ image: trainingPoseVideo });
        } catch (error) {
          console.error(error);
          failTrainingPoseSession("pose_library_unavailable");
          return;
        } finally {
          trainingPoseRuntime.processingFrame = false;
        }
      }

      trainingPoseRuntime.rafId = window.requestAnimationFrame(step);
    };

    trainingPoseRuntime.rafId = window.requestAnimationFrame(step);
  } catch (error) {
    console.error(error);
    const messageKey =
      error?.name === "NotAllowedError" || error?.name === "SecurityError"
        ? "camera_permission_denied"
        : error?.name === "NotFoundError" || error?.name === "OverconstrainedError"
          ? "camera_not_found"
          : error?.message === "getUserMedia unsupported"
            ? "camera_browser_unsupported"
            : error?.message === "Secure context required"
              ? "camera_secure_context_required"
              : error?.message === "Pose library unavailable"
                ? "pose_library_unavailable"
                : "camera_not_found";
    failTrainingPoseSession(messageKey);
  }
}

function stopTrainingPoseSession(options = {}) {
  const { preserveCanvas = false } = options;
  trainingPoseRuntime.sessionToken += 1;

  if (trainingPoseRuntime.rafId) {
    window.cancelAnimationFrame(trainingPoseRuntime.rafId);
    trainingPoseRuntime.rafId = 0;
  }

  if (trainingPoseRuntime.stream) {
    trainingPoseRuntime.stream.getTracks().forEach((track) => track.stop());
    trainingPoseRuntime.stream = null;
  }

  if (trainingPoseVideo) {
    trainingPoseVideo.pause();
    trainingPoseVideo.srcObject = null;
  }

  if (trainingPoseRuntime.pose) {
    trainingPoseRuntime.pose.close();
    trainingPoseRuntime.pose = null;
  }

  trainingPoseRuntime.processingFrame = false;

  if (!preserveCanvas) {
    resetTrainingPoseCanvas();
  }
}

function failTrainingPoseSession(messageKey) {
  stopTrainingPoseSession({ preserveCanvas: true });
  setTrainingPoseState("error");
  setTrainingErrorStatus(messageKey);
  setTrainingFeedbackMessage(messageKey);
  trainingPoseRuntime.passHoldMs = 0;
  updateTrainingPassMeter();
}

function completeTrainingPoseSuccess() {
  trainingPoseRuntime.didPass = true;
  trainingPoseRuntime.passHoldMs = TRAINING_POSE_PASS_SECONDS * 1000;
  setTrainingPoseState("passed");
  setTrainingFeedbackMessage("pose_passed");
  updateTrainingPassMeter();
  stopTrainingPoseSession({ preserveCanvas: true });
}

function formatTrainingTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function getTrainingMarkerThreshold(markerNode) {
  if (!trainingProgressTrack || !markerNode) {
    return 100;
  }

  const trackStart = trainingProgressTrack.offsetLeft;
  const trackWidth = trainingProgressTrack.offsetWidth || 1;
  const markerCenter = markerNode.offsetLeft + markerNode.offsetWidth / 2;

  return ((markerCenter - trackStart) / trackWidth) * 100;
}

function breakTrainingMonster(monsterNode) {
  if (!monsterNode || monsterNode.classList.contains("is-gone")) {
    return;
  }

  window.clearTimeout(trainingMonsterBreakTimers.get(monsterNode));
  monsterNode.classList.remove("is-breaking");
  void monsterNode.offsetWidth;
  monsterNode.classList.add("is-breaking");

  const breakTimer = window.setTimeout(() => {
    monsterNode.classList.remove("is-breaking");
    monsterNode.classList.add("is-gone");
  }, TRAINING_MONSTER_BREAK_DURATION_MS);

  trainingMonsterBreakTimers.set(monsterNode, breakTimer);
}

function syncTrainingMonsters() {
  if (!trainingMonsters.length) {
    return;
  }

  const monsterBreakStep = TRAINING_DURATION_SECONDS / trainingMonsters.length;
  const targetBrokenCount = Math.min(
    trainingMonsters.length,
    Math.floor(
      (TRAINING_DURATION_SECONDS - Math.max(trainingRemainingSeconds, 0)) /
        monsterBreakStep
    )
  );

  while (trainingBrokenMonsterCount < targetBrokenCount) {
    breakTrainingMonster(trainingMonsters[trainingBrokenMonsterCount]);
    trainingBrokenMonsterCount += 1;
  }

  if (trainingRemainingSeconds <= 0) {
    while (trainingBrokenMonsterCount < trainingMonsters.length) {
      breakTrainingMonster(trainingMonsters[trainingBrokenMonsterCount]);
      trainingBrokenMonsterCount += 1;
    }
  }
}

function resetTrainingMonsters() {
  trainingBrokenMonsterCount = 0;

  trainingMonsters.forEach((monsterNode) => {
    window.clearTimeout(trainingMonsterBreakTimers.get(monsterNode));
    monsterNode.classList.remove("is-breaking", "is-gone");
  });
}

function updateTrainingScene() {
  if (!trainingScene || !trainingTimerValue || !trainingProgressComplete || !trainingProgressActive) {
    return;
  }

  const elapsed = TRAINING_DURATION_SECONDS - trainingRemainingSeconds;
  const elapsedRatio = elapsed / TRAINING_DURATION_SECONDS;
  const progressPercent = elapsedRatio * 100;
  const activePercent = progressPercent;

  trainingTimerValue.textContent = formatTrainingTime(trainingRemainingSeconds);
  trainingTimerValue.classList.remove("is-ticking");
  void trainingTimerValue.offsetWidth;
  trainingTimerValue.classList.add("is-ticking");

  trainingScene.style.setProperty(
    "--training-progress-complete",
    "0%"
  );
  trainingScene.style.setProperty(
    "--training-progress-active-left",
    "0%"
  );
  trainingScene.style.setProperty(
    "--training-progress-active-width",
    `${activePercent.toFixed(2)}%`
  );

  const currentMarkerThreshold = getTrainingMarkerThreshold(
    trainingProgressMarkerCurrent
  );
  const nextMarkerThreshold = getTrainingMarkerThreshold(trainingProgressMarkerNext);

  if (trainingProgressMarkerCurrentImage) {
    trainingProgressMarkerCurrentImage.src =
      progressPercent >= currentMarkerThreshold
        ? TRAINING_PAW_ACTIVE_SRC
        : TRAINING_PAW_NEXT_SRC;
  }

  if (trainingProgressMarkerNextImage) {
    trainingProgressMarkerNextImage.src =
      progressPercent >= nextMarkerThreshold
        ? TRAINING_PAW_ACTIVE_SRC
        : TRAINING_PAW_NEXT_SRC;
  }

  syncTrainingMonsters();
  trainingScene.classList.toggle("is-complete", trainingRemainingSeconds <= 0);
}

function stopTrainingTimer() {
  clearInterval(trainingTickTimer);
  trainingTickTimer = 0;
}

function clearRewardingTransition() {
  window.clearTimeout(rewardingTransitionTimer);
  rewardingTransitionTimer = 0;
}

function triggerRewardingConfettiBurst() {
  if (!rewardingConfetti) {
    return;
  }

  rewardingConfetti.classList.remove("is-bursting");
  void rewardingConfetti.offsetWidth;
  rewardingConfetti.classList.add("is-bursting");
}

function scheduleRewardingTransition() {
  clearRewardingTransition();
  shouldGrantRewarding = true;
  rewardingTransitionTimer = window.setTimeout(() => {
    setScreen("rewarding");
  }, 720);
}

function resetTrainingScene() {
  if (!trainingScene) {
    return;
  }

  clearRewardingTransition();
  shouldGrantRewarding = false;
  trainingRemainingSeconds = TRAINING_DURATION_SECONDS;
  trainingScene.classList.remove("is-complete");
  resetTrainingMonsters();
  resetTrainingPoseUi();
  updateTrainingScene();
}

function startTrainingTimer() {
  if (!trainingScene || trainingTickTimer) {
    return;
  }

  stopTrainingTimer();
  updateTrainingScene();

  trainingTickTimer = window.setInterval(() => {
    if (getActiveScreen() !== "training") {
      stopTrainingTimer();
      return;
    }

    if (trainingRemainingSeconds <= 0) {
      stopTrainingTimer();
      if (!trainingPoseRuntime.didPass) {
        setTrainingPoseState("timeout");
        setTrainingFeedbackMessage("time_up_try_again");
        stopTrainingPoseSession({ preserveCanvas: true });
      }
      trainingScene.classList.add("is-complete");
      scheduleRewardingTransition();
      return;
    }

    trainingRemainingSeconds -= 1;
    updateTrainingScene();
  }, 1000);
}

function syncSceneRuntime(screen) {
  closeAllSideTabs();

  if (screen !== "report") {
    resetReportSyncFeedback();
  }

  if (screen === "training") {
    resetTrainingScene();
    startTrainingPoseSession();
    return;
  }

  clearRewardingTransition();
  if (screen !== "rewarding") {
    shouldGrantRewarding = false;
  }
  stopTrainingTimer();
  stopTrainingPoseSession();
}

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setLoginMode(button.dataset.modeTarget);
  });
});

registerTabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setRegisterMode(button.dataset.registerModeTarget);
  });
});

if (registerSubmitButton) {
  registerSubmitButton.addEventListener("click", handleRegisterPasswordSubmit);
}

logoutButton?.addEventListener("click", () => {
  clearCurrentAccount();
  resetLoginFormState({ clearValues: true });
  setLoginMode("password");
  setScreen("login");
});

registerAlertCloseButton?.addEventListener("click", hideRegisterAlert);

qsa('[data-screen="register"] [data-nav-target="login"]').forEach((button) => {
  button.addEventListener("pointerdown", () => {
    suppressRegisterAccountBlur = true;
  });
});

registerAlert?.addEventListener("click", (event) => {
  if (event.target === registerAlert) {
    hideRegisterAlert();
  }
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && registerAlert?.classList.contains("is-visible")) {
    hideRegisterAlert();
  }
});

[registerAccountInput, registerPasswordInput, registerConfirmPasswordInput].forEach(
  (input) => {
    if (input) {
      input.dataset.defaultPlaceholder = input.placeholder;
    }

    input?.addEventListener("input", () => {
      clearRegisterFieldError(input);
    });
  }
);

registerAccountInput?.addEventListener("blur", () => {
  if (suppressRegisterAccountBlur) {
    suppressRegisterAccountBlur = false;
    return;
  }

  const account = registerAccountInput.value.trim();

  if (isRegisteredAccount(account)) {
    showRegisterAccountAlreadyExists();
  }
});

questIntensityButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setQuestIntensity(button.dataset.questIntensity || "standard");
  });
});

if (questCharacter) {
  questCharacter.addEventListener("click", triggerQuestCharacterAnimation);
  questCharacter.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") {
      return;
    }

    event.preventDefault();
    triggerQuestCharacterAnimation();
  });
}

if (questCard) {
  questCard.addEventListener("pointermove", (event) => {
    const bounds = questCard.getBoundingClientRect();
    const offsetX = (event.clientX - bounds.left) / bounds.width;
    const offsetY = (event.clientY - bounds.top) / bounds.height;
    const rotateY = (offsetX - 0.5) * 12;
    const rotateX = (0.5 - offsetY) * 10;

    questCard.classList.add("is-tilting");
    questCard.style.setProperty("--quest-tilt-x", `${rotateX.toFixed(2)}deg`);
    questCard.style.setProperty("--quest-tilt-y", `${rotateY.toFixed(2)}deg`);
  });

  questCard.addEventListener("pointerleave", resetQuestTilt);
  questCard.addEventListener("pointercancel", resetQuestTilt);
  questCard.addEventListener("pointerup", () => {
    window.setTimeout(resetQuestTilt, 80);
  });
}

sideTabStates.forEach((state) => {
  if (!state.node || !state.edge) {
    return;
  }

  const startSideTabDrag = (event, startReveal) => {
    if (getActiveScreen() !== state.screen) {
      return;
    }

    state.pointerId = event.pointerId;
    state.startX = event.clientX;
    state.startReveal = clampQuestSideTabReveal(startReveal);
    state.node.classList.add("is-dragging");
    applySideTabReveal(state.screen, state.startReveal);
  };

  const updateSideTabDrag = (event) => {
    if (state.pointerId !== event.pointerId) {
      return;
    }

    const delta = event.clientX - state.startX;
    applySideTabReveal(state.screen, state.startReveal + delta);
  };

  const stopSideTabDrag = (event) => {
    if (state.pointerId !== event.pointerId) {
      return;
    }

    const shouldOpen = state.reveal >= QUEST_SIDE_TAB_OPEN_THRESHOLD;
    setSideTabOpen(state.screen, shouldOpen);
    resetSideTab(state.screen);
  };

  state.edge.addEventListener("pointerdown", (event) => {
    startSideTabDrag(event, 0);
  });

  state.node.addEventListener("pointerdown", (event) => {
    if (!state.isOpen) {
      return;
    }

    startSideTabDrag(event, state.reveal || QUEST_SIDE_TAB_WIDTH);
  });

  window.addEventListener("pointermove", updateSideTabDrag);
  window.addEventListener("pointerup", stopSideTabDrag);
  window.addEventListener("pointercancel", stopSideTabDrag);
});

if (trainingCameraAction) {
  trainingCameraAction.addEventListener("click", () => {
    if (getActiveScreen() !== "training") {
      return;
    }

    startTrainingPoseSession();
  });
}

if (reportSyncButton) {
  reportSyncButton.addEventListener("click", () => {
    resetReportSyncFeedback();
    reportSyncButton.classList.add("is-success");

    if (reportSyncLabel) {
      reportSyncLabel.textContent = "Synced!";
    }

    if (reportSyncToast) {
      reportSyncToast.classList.add("is-visible");
    }

    reportSyncTimer = window.setTimeout(() => {
      if (reportSyncToast) {
        reportSyncToast.classList.remove("is-visible");
      }
    }, 2000);
  });
}

sideTabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.remove("is-pop");
    void button.offsetWidth;
    button.classList.add("is-pop");

    window.setTimeout(() => {
      button.classList.remove("is-pop");
    }, 220);
  });
});

clothesTabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setClothesTab(button.dataset.clothesTab || "clothes");
  });
});

clothesItemButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setClothesItem(button);
  });
});

clothesDoneButton?.addEventListener("click", () => {
  requestSelectedClothesPurchase();
});

clothesSaveButton?.addEventListener("click", () => {
  saveCurrentClothesSelection();
});

clothesPurchaseCancelButton?.addEventListener("click", () => {
  closeClothesPurchaseModal();
});

clothesPurchaseConfirmButton?.addEventListener("click", () => {
  confirmSelectedClothesPurchase();
});

movementOptionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setMovement(button.dataset.movementOption || "idle");
  });
});

circlePostTriggers.forEach((button) => {
  button.addEventListener("click", () => {
    openCircleDetail(button);
  });

  button.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openCircleDetail(button);
    }
  });
});

circlePostBackButtons.forEach((button) => {
  button.addEventListener("click", () => {
    closeCircleDetail();
  });
});

circleChatTriggers.forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    openCircleChat();
  });

  button.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      event.stopPropagation();
      openCircleChat();
    }
  });
});

circleChatBackButtons.forEach((button) => {
  button.addEventListener("click", () => {
    closeCircleChat();
  });
});

circlePostStickerButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setCircleSticker(button);
  });

  button.addEventListener("pointerdown", (event) => {
    startCircleStickerDrag(button, event);
  });

  button.addEventListener("pointermove", (event) => {
    updateCircleStickerDrag(button, event);
  });

  button.addEventListener("pointerup", (event) => {
    endCircleStickerDrag(button, event);
  });

  button.addEventListener("pointercancel", (event) => {
    endCircleStickerDrag(button, event);
  });
});

circleCheerButtons.forEach((button) => {
  const symbol = button.dataset.circleCheerSymbol || "👍";

  button.setAttribute("aria-pressed", "false");
  button.textContent = `${symbol} Like`;

  button.addEventListener("click", (event) => {
    event.stopPropagation();
    toggleCircleCheer(button);
  });
});

circleFriendSearchButton?.addEventListener("click", () => {
  searchCircleFriend();
});

circleFriendSearchInput?.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    searchCircleFriend();
  }
});

circleFriendSearchCloseButton?.addEventListener("click", () => {
  closeCircleFriendModal(circleFriendSearchModal);
});

circleFriendSearchModal?.addEventListener("click", (event) => {
  if (event.target === circleFriendSearchModal) {
    closeCircleFriendModal(circleFriendSearchModal);
  }
});

circleFriendSearchResult?.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-circle-friend-add]");

  if (!addButton) {
    return;
  }

  sendCircleFriendRequest(addButton.dataset.circleFriendAdd || "");
});

circleFriendRequestsButton?.addEventListener("click", () => {
  renderCircleFriendRequests();
  openCircleFriendModal(circleFriendRequestsModal);
});

circleFriendRequestsCloseButton?.addEventListener("click", () => {
  closeCircleFriendModal(circleFriendRequestsModal);
});

circleFriendRequestsModal?.addEventListener("click", (event) => {
  if (event.target === circleFriendRequestsModal) {
    closeCircleFriendModal(circleFriendRequestsModal);
  }
});

circleFriendRequestsList?.addEventListener("click", (event) => {
  const acceptButton = event.target.closest("[data-circle-friend-accept]");
  const rejectButton = event.target.closest("[data-circle-friend-reject]");

  if (acceptButton) {
    respondToCircleFriendRequest(acceptButton.dataset.circleFriendAccept || "", true);
    return;
  }

  if (rejectButton) {
    respondToCircleFriendRequest(rejectButton.dataset.circleFriendReject || "", false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") {
    return;
  }

  closeCircleFriendModal(circleFriendSearchModal);
  closeCircleFriendModal(circleFriendRequestsModal);
});

if (currentCircleSticker) {
  setCircleSticker(currentCircleSticker);
}

if (loginForm) {
  loginForm.addEventListener("submit", handlePasswordLoginSubmit);
}

[loginAccountInput, loginPasswordInput].forEach((input) => {
  if (input) {
    input.dataset.defaultPlaceholder = input.placeholder;
  }

  input?.addEventListener("input", () => {
    clearLoginFieldError(input);
    setLoginStatus("");
  });
});

navButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const target = button.dataset.navTarget;
    const currentScreen = getActiveScreen();

    if (target === "register") {
      setRegisterMode("face");
      setScreen("register");
      return;
    }

    if (target === "profile") {
      if (currentScreen === "register") {
        resetProfileState();
      }
      setScreen("profile");
      return;
    }

    if (target === "pet") {
      setScreen("pet");
      return;
    }

    if (target === "quest") {
      setScreen("quest");
      return;
    }

    if (target === "clothes") {
      setScreen("clothes");
      return;
    }

    if (target === "circle") {
      setScreen("circle");
      return;
    }

    if (target === "training") {
      setScreen("training");
      return;
    }

    if (target === "report") {
      setScreen("report");
      return;
    }

    if (target === "login") {
      setRegisterMode("face");
      setScreen("login");
      setLoginMode(lastLoginMode);
      return;
    }

    if (target === "register-face") {
      setRegisterMode("face");
      setScreen("register");
      return;
    }

    if (target === "register-password") {
      setRegisterMode("password");
      setScreen("register");
    }
  });
});

passwordToggles.forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const inputId = toggle.dataset.passwordTarget;
    const input = inputId ? document.getElementById(inputId) : null;

    if (!input) {
      return;
    }

    const isHidden = input.type === "password";
    input.type = isHidden ? "text" : "password";
    toggle.classList.toggle("is-visible", isHidden);
    toggle.setAttribute("aria-pressed", String(isHidden));
    toggle.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
  });
});

setClothesTab(currentClothesTab);
renderClothesSelection();
setMovement(currentMovement);
hydrateStoredLoginCredentials();

function updateAgeDisplay(age) {
  currentAge = age;

  if (ageCurrent) {
    ageCurrent.textContent = String(age);
  }

  const values = qsa("[data-age-offset]");

  values.forEach((node) => {
    const offset = Number(node.getAttribute("data-age-offset") || 0);
    const value = age + offset;
    node.textContent = value >= 6 && value <= 10 ? String(value) : "";
  });
}

function clampAge(age) {
  return Math.max(6, Math.min(10, age));
}

function clampPet(index) {
  return Math.max(0, Math.min(1, index));
}

function setPetIndex(index) {
  if (!petCard) {
    return;
  }

  currentPet = clampPet(index);
  petCard.dataset.petIndex = String(currentPet);

  petButtons.forEach((button) => {
    const isActive = Number(button.dataset.petOption) === currentPet;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function setGenderSelection(gender) {
  selectedGender = gender;

  genderButtons.forEach((button) => {
    const isActive = Boolean(gender) && button.dataset.genderOption === gender;
    button.classList.toggle("is-selected", isActive);
    button.setAttribute("aria-checked", String(isActive));
  });
}

function resetProfileState() {
  setGenderSelection(null);
}

genderButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setGenderSelection(button.dataset.genderOption || null);
  });
});

ageStepButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const delta = Number(button.dataset.ageStep || 0);
    updateAgeDisplay(clampAge(currentAge + delta));
  });
});

if (ageDragSurface) {
  let dragPointerId = null;
  let dragStartX = 0;
  let dragMoved = false;

  ageDragSurface.addEventListener("pointerdown", (event) => {
    dragPointerId = event.pointerId;
    dragStartX = event.clientX;
    dragMoved = false;
    ageDragSurface.classList.add("is-dragging");
  });

  ageDragSurface.addEventListener("pointermove", (event) => {
    if (dragPointerId !== event.pointerId) {
      return;
    }

    const delta = event.clientX - dragStartX;

    if (Math.abs(delta) < 42) {
      return;
    }

    const steps = Math.trunc(Math.abs(delta) / 42);

    if (steps < 1) {
      return;
    }

    dragMoved = true;
    const direction = delta < 0 ? 1 : -1;
    updateAgeDisplay(clampAge(currentAge + direction * steps));
    dragStartX = event.clientX;
  });

  const stopAgeDrag = () => {
    dragPointerId = null;
    dragStartX = 0;
    ageDragSurface.classList.remove("is-dragging");
  };

  ageDragSurface.addEventListener("pointerup", stopAgeDrag);
  ageDragSurface.addEventListener("pointercancel", stopAgeDrag);
  ageDragSurface.addEventListener("pointerleave", () => {
    if (!dragMoved || dragPointerId === null) {
      return;
    }

    stopAgeDrag();
  });
}

petButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setPetIndex(Number(button.dataset.petOption || 0));
  });
});

if (petDragSurface) {
  let dragPointerId = null;
  let dragStartX = 0;

  const stopPetDrag = () => {
    dragPointerId = null;
    dragStartX = 0;
    petDragSurface.classList.remove("is-dragging");
  };

  petDragSurface.addEventListener("pointerdown", (event) => {
    dragPointerId = event.pointerId;
    dragStartX = event.clientX;
    petDragSurface.classList.add("is-dragging");
  });

  petDragSurface.addEventListener("pointermove", (event) => {
    if (dragPointerId !== event.pointerId) {
      return;
    }

    const delta = event.clientX - dragStartX;

    if (Math.abs(delta) < 54) {
      return;
    }

    setPetIndex(currentPet + (delta < 0 ? 1 : -1));
    dragStartX = event.clientX;
  });

  petDragSurface.addEventListener("pointerup", stopPetDrag);
  petDragSurface.addEventListener("pointercancel", stopPetDrag);
  petDragSurface.addEventListener("pointerleave", () => {
    if (dragPointerId === null) {
      return;
    }

    stopPetDrag();
  });
}

sculptCanvases.forEach(setupSculptCanvas);

primaryActionButtons.forEach((button) => {
  button.addEventListener("pointerenter", () => {
    button.classList.add("is-armed");
  });

  button.addEventListener("pointerleave", () => {
    button.classList.remove("is-armed");
    button.style.setProperty("--pointer-x", "50%");
    button.style.setProperty("--pointer-y", "50%");
  });

  button.addEventListener("pointermove", (event) => {
    const bounds = button.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;

    button.style.setProperty("--pointer-x", `${x}%`);
    button.style.setProperty("--pointer-y", `${y}%`);
  });
});

setLoginMode(loginCard?.dataset.mode || "password");
setRegisterMode(registerCard?.dataset.mode || "face");
setQuestIntensity(currentQuestIntensity);
resetProfileState();
setPetIndex(currentPet);
updateAgeDisplay(currentAge);
setScreen(getInitialScreen(), { immediate: true });
