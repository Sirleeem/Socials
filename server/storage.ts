import { type Profile, type InsertProfile, type SocialLink, type InsertSocialLink } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getProfile(): Promise<Profile | undefined>;
  updateProfile(profile: InsertProfile): Promise<Profile>;
  getSocialLinks(): Promise<SocialLink[]>;
  createSocialLink(link: InsertSocialLink): Promise<SocialLink>;
  updateSocialLink(id: string, link: Partial<InsertSocialLink>): Promise<SocialLink | undefined>;
  deleteSocialLink(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private profile: Profile;
  private socialLinks: Map<string, SocialLink>;
  private linkOrder: number = 0;

  constructor() {
    // Initialize with default profile
    const profileId = randomUUID();
    this.profile = {
      id: profileId,
      name: "Alex Morgan",
      bio: "Creative designer & developer sharing inspiration, tutorials, and projects across the web",
      imageUrl: "/attached_assets/generated_images/Professional_profile_picture_placeholder_a7f29070.png",
      initials: "AM",
    };

    // Initialize with default social links
    this.socialLinks = new Map();
    
    const defaultLinks: Array<Omit<SocialLink, 'id' | 'profileId'>> = [
      {
        platform: 'instagram',
        label: 'Instagram',
        url: 'https://instagram.com/alexmorgan',
        username: '@alexmorgan',
        icon: 'instagram',
        order: 0,
      },
      {
        platform: 'twitter',
        label: 'Twitter',
        url: 'https://twitter.com/alexmorgan',
        username: '@alexmorgan',
        icon: 'twitter',
        order: 1,
      },
      {
        platform: 'snapchat',
        label: 'Snapchat',
        url: 'https://snapchat.com/add/alexmorgan',
        username: '@alexmorgan',
        icon: 'snapchat',
        order: 2,
      },
      {
        platform: 'github',
        label: 'GitHub',
        url: 'https://github.com/alexmorgan',
        username: '@alexmorgan',
        icon: 'github',
        order: 3,
      },
      {
        platform: 'reddit',
        label: 'Reddit',
        url: 'https://reddit.com/user/alexmorgan',
        username: 'u/alexmorgan',
        icon: 'reddit',
        order: 4,
      },
      {
        platform: 'tiktok',
        label: 'TikTok',
        url: 'https://tiktok.com/@alexmorgan',
        username: '@alexmorgan',
        icon: 'tiktok',
        order: 5,
      },
      {
        platform: 'website',
        label: 'Portfolio Website',
        url: 'https://alexmorgan.com',
        username: null,
        icon: 'website',
        order: 6,
      },
    ];

    defaultLinks.forEach(link => {
      const id = randomUUID();
      const socialLink: SocialLink = {
        id,
        profileId,
        platform: link.platform,
        label: link.label,
        url: link.url,
        username: link.username ?? null,
        icon: link.icon,
        order: link.order,
      };
      this.socialLinks.set(id, socialLink);
      this.linkOrder = Math.max(this.linkOrder, link.order + 1);
    });
  }

  async getProfile(): Promise<Profile | undefined> {
    return this.profile;
  }

  async updateProfile(profile: InsertProfile): Promise<Profile> {
    this.profile = { ...this.profile, ...profile };
    return this.profile;
  }

  async getSocialLinks(): Promise<SocialLink[]> {
    return Array.from(this.socialLinks.values()).sort((a, b) => a.order - b.order);
  }

  async createSocialLink(link: InsertSocialLink): Promise<SocialLink> {
    const id = randomUUID();
    const socialLink: SocialLink = {
      id,
      profileId: this.profile.id,
      platform: link.platform,
      label: link.label,
      url: link.url,
      username: link.username ?? null,
      icon: link.icon,
      order: link.order ?? this.linkOrder++,
    };
    this.socialLinks.set(id, socialLink);
    return socialLink;
  }

  async updateSocialLink(id: string, link: Partial<InsertSocialLink>): Promise<SocialLink | undefined> {
    const existing = this.socialLinks.get(id);
    if (!existing) return undefined;
    
    const updated: SocialLink = { ...existing, ...link };
    this.socialLinks.set(id, updated);
    return updated;
  }

  async deleteSocialLink(id: string): Promise<boolean> {
    return this.socialLinks.delete(id);
  }
}

export const storage = new MemStorage();
