export interface TikTokExport {
  Activity: {
    "Video Browsing History": {
      VideoList: Array<{ Date: string; VideoLink: string }>;
    };
    "Like List": {
      ItemFavoriteList: Array<{ Date: string; VideoLink: string }>;
    };
    "Search History": {
      SearchList: Array<{ Date: string; SearchTerm: string }>;
    };
    "Favorite Videos": {
      FavoriteVideoList: Array<{ Date: string; VideoLink: string }>;
    };
  };
}

export type ProfileSource = "onboarding" | "data_upload" | "hybrid";
export type FriendshipStatus = "pending" | "accepted";
export type UploadStatus = "processing" | "complete" | "failed";
export type ReactionTargetType = "profile" | "taste" | "recap";

export interface OnboardingData {
  subcultures: string[];
  creators: string[];
  hashtags: string[];
  sounds: string[];
}

export interface CompatibilityResult {
  score: number;
  sharedSubcultures: string[];
  sharedCreators: string[];
  sharedHashtags: string[];
}

export interface TasteCardData {
  username: string;
  displayName: string;
  avatarUrl: string | null;
  subcultures: string[];
  creators: string[];
  hashtags: string[];
  vibeDescription: string;
  profileSource: ProfileSource;
}
