export const DESIGN_WIDTH = 1920;
export const DESIGN_HEIGHT = 1080;

export const SCREEN_TRANSITION_MS = 320;

export const QUEST_SIDE_TAB_WIDTH = 136;
export const QUEST_SIDE_TAB_OPEN_THRESHOLD = 68;

export const TRAINING_DURATION_SECONDS = 40;
export const TRAINING_PAW_ACTIVE_SRC = "./assets/training-paw-active.svg";
export const TRAINING_PAW_NEXT_SRC = "./assets/training-paw-next.svg";
export const TRAINING_MONSTER_BREAK_DURATION_MS = 920;
export const TRAINING_POSE_PASS_SECONDS = 5;
export const TRAINING_POSE_FRAME_WIDTH = 640;
export const TRAINING_POSE_FRAME_HEIGHT = 440;
export const TRAINING_POSE_CONFIDENCE_THRESHOLD = 0.58;
export const TRAINING_POSE_FRONT_KNEE_MAX_DEGREES = 128;
export const TRAINING_POSE_FRONT_KNEE_MIN_DEGREES = 65;
export const TRAINING_POSE_FRONT_KNEE_OFFSET_LIMIT = 0.12;
export const TRAINING_POSE_ARM_LEVEL_TOLERANCE = 0.12;
export const TRAINING_POSE_ARM_STRAIGHT_MIN_DEGREES = 154;
export const TRAINING_POSE_TORSO_TILT_LIMIT = 0.07;
export const TRAINING_POSE_VALID_STREAK_FRAMES = 4;
export const TRAINING_POSE_ISSUE_STREAK_FRAMES = 5;
export const TRAINING_POSE_SKELETON_CONNECTIONS = [
  [11, 13],
  [13, 15],
  [12, 14],
  [14, 16],
  [11, 12],
  [11, 23],
  [12, 24],
  [23, 24],
  [23, 25],
  [25, 27],
  [24, 26],
  [26, 28],
];
export const TRAINING_POSE_LANDMARKS = {
  nose: 0,
  leftShoulder: 11,
  rightShoulder: 12,
  leftElbow: 13,
  rightElbow: 14,
  leftWrist: 15,
  rightWrist: 16,
  leftHip: 23,
  rightHip: 24,
  leftKnee: 25,
  rightKnee: 26,
  leftAnkle: 27,
  rightAnkle: 28,
};
export const TRAINING_POSE_ISSUE_PRIORITY = [
  "no_person_detected",
  "bend_front_knee",
  "raise_arms_level",
  "straighten_arms",
  "keep_torso_upright",
];

export const TRAINING_FEEDBACK_MESSAGES = {
  camera_permission_prompt: "Enable your camera and I will check your warrior pose.",
  camera_loading: "Camera is getting ready. Step into the tracking frame.",
  camera_permission_denied: "Camera permission was denied. Allow access so I can coach your pose.",
  camera_not_found: "No camera was found. Try another device or check your camera settings.",
  camera_browser_unsupported: "This browser environment cannot open the camera. Try a system browser instead.",
  camera_secure_context_required: "This page cannot access the camera in the current environment. Open it in a secure browser page.",
  pose_library_unavailable: "The pose tracking module did not load. Refresh with a network connection and try again.",
  no_person_detected: "Step into the frame so I can see your full skeleton.",
  bend_front_knee: "Bend your front knee a little more.",
  raise_arms_level: "Raise both arms until they are level.",
  straighten_arms: "Straighten both arms like a warrior.",
  keep_torso_upright: "Keep your torso upright. Do not lean forward or back.",
  great_job_hold_it: "Great job. Keep holding that warrior pose.",
  pose_passed: "Amazing. Your warrior pose looks correct now!",
  time_up_try_again: "Time is up. Let's try again and make it steadier.",
};

export const TRAINING_STATUS_MESSAGES = {
  idle: "Skeleton tracking will appear here during training.",
  requesting_permission: "Requesting camera permission...",
  loading: "Starting warrior pose tracking...",
  tracking: "Tracking: keep your full body inside the frame.",
  no_person: "No full body detected yet.",
  passed: "Pose approved. Nice hold.",
  timeout: "Training finished. You can try again.",
  error: "Camera unavailable. Tap the button above and check browser permissions.",
};

export const TRAINING_ERROR_STATUS_MESSAGES = {
  camera_permission_denied: "Permission denied: please allow this page to use the camera.",
  camera_not_found: "No available camera was detected.",
  camera_browser_unsupported: "This browser environment does not support getUserMedia.",
  camera_secure_context_required: "This page is not running in a camera-safe secure context.",
  pose_library_unavailable: "The pose tracking script did not load successfully.",
};

export const TRAINING_HINT_VISIBLE_MESSAGE_KEYS = new Set([
  "no_person_detected",
  "bend_front_knee",
  "raise_arms_level",
  "straighten_arms",
  "keep_torso_upright",
  "time_up_try_again",
]);
