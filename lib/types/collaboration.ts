// Collaboration Types for Real-time Editing

import { VideoConfig } from "./video-config";

// User/Session Types
export interface CollaboratorUser {
  id: string;
  name: string;
  email?: string;
  avatar?: string;
  color: string; // Unique color for cursor/highlighting
}

export interface CollaboratorPresence {
  user: CollaboratorUser;
  sessionId: string;
  lastSeen: string;
  isOnline: boolean;
  cursor?: {
    x: number;
    y: number;
    tab?: string;
    element?: string;
  };
  selection?: {
    field: string;
    start?: number;
    end?: number;
  };
  isTyping: boolean;
  activeTab: string;
}

// Project/Document Types
export interface CollaborationProject {
  id: string;
  name: string;
  description?: string;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
  config: VideoConfig;
  version: number;
  collaborators: ProjectCollaborator[];
  settings: ProjectSettings;
}

export interface ProjectCollaborator {
  userId: string;
  user: CollaboratorUser;
  role: CollaboratorRole;
  addedAt: string;
  addedBy: string;
  lastAccessed?: string;
}

export type CollaboratorRole = "owner" | "editor" | "viewer";

export interface ProjectSettings {
  allowPublicView: boolean;
  allowPublicEdit: boolean;
  requireApproval: boolean;
  autoSaveInterval: number; // milliseconds
  maxCollaborators: number;
}

// Change/Sync Types
export interface ConfigChange {
  id: string;
  projectId: string;
  userId: string;
  timestamp: string;
  path: string; // dot-notation path to changed field
  previousValue: unknown;
  newValue: unknown;
  applied: boolean;
}

export interface ConfigVersion {
  id: string;
  projectId: string;
  version: number;
  config: VideoConfig;
  createdAt: string;
  createdBy: string;
  description?: string;
  isAutoSave: boolean;
}

export interface SyncState {
  projectId: string;
  localVersion: number;
  remoteVersion: number;
  pendingChanges: ConfigChange[];
  lastSyncAt: string;
  isSyncing: boolean;
  hasConflicts: boolean;
  conflicts: ConfigConflict[];
}

export interface ConfigConflict {
  id: string;
  path: string;
  localValue: unknown;
  remoteValue: unknown;
  localTimestamp: string;
  remoteTimestamp: string;
  resolvedBy?: string;
  resolution?: "local" | "remote" | "merged";
}

// WebSocket Message Types
export type CollaborationMessageType =
  | "join"
  | "leave"
  | "presence"
  | "change"
  | "sync"
  | "conflict"
  | "version"
  | "cursor"
  | "selection"
  | "typing"
  | "chat"
  | "error";

export interface CollaborationMessage<T = unknown> {
  type: CollaborationMessageType;
  projectId: string;
  userId: string;
  sessionId: string;
  timestamp: string;
  payload: T;
}

export interface JoinPayload {
  user: CollaboratorUser;
  requestedRole?: CollaboratorRole;
}

export interface LeavePayload {
  reason?: "disconnect" | "logout" | "timeout" | "kicked";
}

export interface PresencePayload {
  presence: Omit<CollaboratorPresence, "user">;
}

export interface ChangePayload {
  changes: ConfigChange[];
  baseVersion: number;
}

export interface SyncPayload {
  version: number;
  config?: VideoConfig;
  changes?: ConfigChange[];
}

export interface CursorPayload {
  x: number;
  y: number;
  tab?: string;
  element?: string;
}

export interface SelectionPayload {
  field: string;
  start?: number;
  end?: number;
}

export interface ChatPayload {
  message: string;
  mentions?: string[];
}

// Collaboration State
export interface CollaborationState {
  isConnected: boolean;
  isConnecting: boolean;
  connectionError?: string;
  currentProject?: CollaborationProject;
  currentUser?: CollaboratorUser;
  sessionId?: string;
  collaborators: CollaboratorPresence[];
  syncState: SyncState | null;
  versionHistory: ConfigVersion[];
  chatMessages: ChatMessage[];
}

export interface ChatMessage {
  id: string;
  userId: string;
  user: CollaboratorUser;
  message: string;
  timestamp: string;
  mentions: string[];
  read: boolean;
}

// Invitation Types
export interface ProjectInvitation {
  id: string;
  projectId: string;
  projectName: string;
  inviterId: string;
  inviterName: string;
  inviteeEmail: string;
  role: CollaboratorRole;
  createdAt: string;
  expiresAt: string;
  status: "pending" | "accepted" | "declined" | "expired";
}

// Default values
export const DEFAULT_PROJECT_SETTINGS: ProjectSettings = {
  allowPublicView: false,
  allowPublicEdit: false,
  requireApproval: true,
  autoSaveInterval: 5000, // 5 seconds
  maxCollaborators: 10,
};

// Helper: Generate unique collaborator color
export function generateCollaboratorColor(userId: string): string {
  const colors = [
    "#EF4444", // red
    "#F97316", // orange
    "#EAB308", // yellow
    "#22C55E", // green
    "#14B8A6", // teal
    "#3B82F6", // blue
    "#8B5CF6", // violet
    "#EC4899", // pink
    "#F43F5E", // rose
    "#6366F1", // indigo
  ];

  // Generate consistent color from userId
  let hash = 0;
  for (let i = 0; i < userId.length; i++) {
    hash = userId.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}

// Helper: Generate session ID
export function generateSessionId(): string {
  return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

// Helper: Get role permissions
export function getRolePermissions(role: CollaboratorRole): {
  canView: boolean;
  canEdit: boolean;
  canInvite: boolean;
  canDelete: boolean;
  canManageCollaborators: boolean;
} {
  switch (role) {
    case "owner":
      return {
        canView: true,
        canEdit: true,
        canInvite: true,
        canDelete: true,
        canManageCollaborators: true,
      };
    case "editor":
      return {
        canView: true,
        canEdit: true,
        canInvite: false,
        canDelete: false,
        canManageCollaborators: false,
      };
    case "viewer":
      return {
        canView: true,
        canEdit: false,
        canInvite: false,
        canDelete: false,
        canManageCollaborators: false,
      };
  }
}
