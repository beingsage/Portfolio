export type ProfilePlatform = "GitHub" | "Hashnode" | "LinkedIn" | "LeetCode" | "YouTube";

export type ProfileViewerRequest = {
  platform: ProfilePlatform;
  url: string;
};

export function openProfileViewer(request: ProfileViewerRequest) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<ProfileViewerRequest>("portfolio:profile-open", { detail: request }));
}
