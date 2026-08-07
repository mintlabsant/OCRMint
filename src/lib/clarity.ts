import Clarity from "@microsoft/clarity";

const PROJECT_ID = "xyfmihxmyb";

let initialized = false;

export function initializeClarity() {
  if (initialized) return;

  Clarity.init(PROJECT_ID);
  initialized = true;
}