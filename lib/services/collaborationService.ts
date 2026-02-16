// Collaboration Service
// Manages real-time collaboration, sync, and presence for video projects

import {
  CollaboratorUser,
  CollaboratorPresence,
  CollaborationProject,
  CollaboratorRole,
  ConfigChange,
  ConfigVersion,
  CollaborationMessage,
  ProjectInvitation,
  DEFAULT_PROJECT_SETTINGS,
  generateCollaboratorColor,
  generateSessionId,
  getRolePermissions,
} from "../types/collaboration";
import { VideoConfig, DEFAULT_CONFIG } from "../types/video-config";

// Storage keys
const STORAGE_KEYS = {
  PROJECTS: "collab_projects",
  USER: "collab_current_user",
  INVITATIONS: "collab_invitations",
  VERSIONS: "collab_versions",
};

// In-memory state for demo (in production, use WebSocket)
let connectedSessions: Map<string, CollaboratorPresence> = new Map();
let messageListeners: Set<(message: CollaborationMessage) => void> = new Set();
let currentSessionId: string | null = null;

/**
 * Initialize or get current user
 */
export function getCurrentUser(): CollaboratorUser | null {
  if (typeof window === "undefined") return null;

  const stored = localStorage.getItem(STORAGE_KEYS.USER);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return null;
    }
  }
  return null;
}

/**
 * Create or update current user
 */
export function setCurrentUser(name: string, email?: string): CollaboratorUser {
  const existingUser = getCurrentUser();
  const userId = existingUser?.id || `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

  const user: CollaboratorUser = {
    id: userId,
    name,
    email,
    color: generateCollaboratorColor(userId),
  };

  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  return user;
}

/**
 * Get all projects from storage
 */
export function getProjects(): CollaborationProject[] {
  if (typeof window === "undefined") return [];

  const stored = localStorage.getItem(STORAGE_KEYS.PROJECTS);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return [];
    }
  }
  return [];
}

/**
 * Save projects to storage
 */
function saveProjects(projects: CollaborationProject[]): void {
  localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
}

/**
 * Create a new collaboration project
 */
export function createProject(
  name: string,
  config: VideoConfig = DEFAULT_CONFIG,
  description?: string
): CollaborationProject | null {
  const user = getCurrentUser();
  if (!user) return null;

  const project: CollaborationProject = {
    id: `project_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    name,
    description,
    ownerId: user.id,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    config,
    version: 1,
    collaborators: [
      {
        userId: user.id,
        user,
        role: "owner",
        addedAt: new Date().toISOString(),
        addedBy: user.id,
      },
    ],
    settings: DEFAULT_PROJECT_SETTINGS,
  };

  const projects = getProjects();
  projects.push(project);
  saveProjects(projects);

  // Create initial version
  saveVersion(project.id, config, user.id, "Initial version", false);

  return project;
}

/**
 * Get a project by ID
 */
export function getProject(projectId: string): CollaborationProject | null {
  const projects = getProjects();
  return projects.find((p) => p.id === projectId) || null;
}

/**
 * Update a project
 */
export function updateProject(
  projectId: string,
  updates: Partial<CollaborationProject>
): CollaborationProject | null {
  const projects = getProjects();
  const index = projects.findIndex((p) => p.id === projectId);

  if (index === -1) return null;

  const updated: CollaborationProject = {
    ...projects[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  projects[index] = updated;
  saveProjects(projects);

  // Broadcast update to collaborators
  broadcastMessage({
    type: "sync",
    projectId,
    userId: getCurrentUser()?.id || "unknown",
    sessionId: currentSessionId || "unknown",
    timestamp: new Date().toISOString(),
    payload: {
      version: updated.version,
      config: updated.config,
    },
  });

  return updated;
}

/**
 * Update project config with change tracking
 */
export function updateProjectConfig(
  projectId: string,
  newConfig: VideoConfig,
  changedPath: string,
  previousValue: unknown,
  newValue: unknown
): CollaborationProject | null {
  const user = getCurrentUser();
  if (!user) return null;

  const project = getProject(projectId);
  if (!project) return null;

  // Check permissions
  const collaborator = project.collaborators.find((c) => c.userId === user.id);
  if (!collaborator || !getRolePermissions(collaborator.role).canEdit) {
    return null;
  }

  // Create change record
  const change: ConfigChange = {
    id: `change_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    projectId,
    userId: user.id,
    timestamp: new Date().toISOString(),
    path: changedPath,
    previousValue,
    newValue,
    applied: true,
  };

  // Update project
  const updated = updateProject(projectId, {
    config: newConfig,
    version: project.version + 1,
  });

  if (updated) {
    // Broadcast change to collaborators
    broadcastMessage({
      type: "change",
      projectId,
      userId: user.id,
      sessionId: currentSessionId || "unknown",
      timestamp: new Date().toISOString(),
      payload: {
        changes: [change],
        baseVersion: project.version,
      },
    });
  }

  return updated;
}

/**
 * Delete a project
 */
export function deleteProject(projectId: string): boolean {
  const user = getCurrentUser();
  if (!user) return false;

  const project = getProject(projectId);
  if (!project || project.ownerId !== user.id) return false;

  const projects = getProjects();
  const filtered = projects.filter((p) => p.id !== projectId);
  saveProjects(filtered);

  return true;
}

/**
 * Get version history for a project
 */
export function getVersionHistory(projectId: string): ConfigVersion[] {
  if (typeof window === "undefined") return [];

  const key = `${STORAGE_KEYS.VERSIONS}_${projectId}`;
  const stored = localStorage.getItem(key);

  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return [];
    }
  }
  return [];
}

/**
 * Save a version
 */
export function saveVersion(
  projectId: string,
  config: VideoConfig,
  userId: string,
  description?: string,
  isAutoSave: boolean = true
): ConfigVersion {
  const versions = getVersionHistory(projectId);

  const version: ConfigVersion = {
    id: `version_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    projectId,
    version: versions.length + 1,
    config,
    createdAt: new Date().toISOString(),
    createdBy: userId,
    description,
    isAutoSave,
  };

  versions.push(version);

  // Keep only last 50 versions
  const trimmed = versions.slice(-50);
  localStorage.setItem(`${STORAGE_KEYS.VERSIONS}_${projectId}`, JSON.stringify(trimmed));

  return version;
}

/**
 * Restore a version
 */
export function restoreVersion(
  projectId: string,
  versionId: string
): CollaborationProject | null {
  const versions = getVersionHistory(projectId);
  const version = versions.find((v) => v.id === versionId);

  if (!version) return null;

  return updateProject(projectId, { config: version.config });
}

/**
 * Add a collaborator to a project
 */
export function addCollaborator(
  projectId: string,
  user: CollaboratorUser,
  role: CollaboratorRole
): boolean {
  const currentUser = getCurrentUser();
  if (!currentUser) return false;

  const project = getProject(projectId);
  if (!project) return false;

  // Check if current user can add collaborators
  const currentCollaborator = project.collaborators.find(
    (c) => c.userId === currentUser.id
  );
  if (
    !currentCollaborator ||
    !getRolePermissions(currentCollaborator.role).canManageCollaborators
  ) {
    return false;
  }

  // Check if user is already a collaborator
  if (project.collaborators.some((c) => c.userId === user.id)) {
    return false;
  }

  // Add collaborator
  project.collaborators.push({
    userId: user.id,
    user,
    role,
    addedAt: new Date().toISOString(),
    addedBy: currentUser.id,
  });

  updateProject(projectId, { collaborators: project.collaborators });
  return true;
}

/**
 * Remove a collaborator from a project
 */
export function removeCollaborator(projectId: string, userId: string): boolean {
  const currentUser = getCurrentUser();
  if (!currentUser) return false;

  const project = getProject(projectId);
  if (!project) return false;

  // Cannot remove the owner
  if (project.ownerId === userId) return false;

  // Check permissions
  const currentCollaborator = project.collaborators.find(
    (c) => c.userId === currentUser.id
  );
  if (
    !currentCollaborator ||
    !getRolePermissions(currentCollaborator.role).canManageCollaborators
  ) {
    return false;
  }

  project.collaborators = project.collaborators.filter((c) => c.userId !== userId);
  updateProject(projectId, { collaborators: project.collaborators });
  return true;
}

/**
 * Join a project session
 */
export function joinSession(projectId: string): {
  sessionId: string;
  presence: CollaboratorPresence;
} | null {
  const user = getCurrentUser();
  if (!user) return null;

  const project = getProject(projectId);
  if (!project) return null;

  // Check if user has access
  const collaborator = project.collaborators.find((c) => c.userId === user.id);
  if (!collaborator && !project.settings.allowPublicView) return null;

  const sessionId = generateSessionId();
  currentSessionId = sessionId;

  const presence: CollaboratorPresence = {
    user,
    sessionId,
    lastSeen: new Date().toISOString(),
    isOnline: true,
    isTyping: false,
    activeTab: "prompt",
  };

  connectedSessions.set(sessionId, presence);

  // Broadcast join message
  broadcastMessage({
    type: "join",
    projectId,
    userId: user.id,
    sessionId,
    timestamp: new Date().toISOString(),
    payload: { user },
  });

  return { sessionId, presence };
}

/**
 * Leave a project session
 */
export function leaveSession(projectId: string): void {
  const user = getCurrentUser();
  if (!user || !currentSessionId) return;

  connectedSessions.delete(currentSessionId);

  // Broadcast leave message
  broadcastMessage({
    type: "leave",
    projectId,
    userId: user.id,
    sessionId: currentSessionId,
    timestamp: new Date().toISOString(),
    payload: { reason: "disconnect" },
  });

  currentSessionId = null;
}

/**
 * Update presence (cursor, selection, etc.)
 */
export function updatePresence(
  projectId: string,
  updates: Partial<Omit<CollaboratorPresence, "user" | "sessionId">>
): void {
  const user = getCurrentUser();
  if (!user || !currentSessionId) return;

  const presence = connectedSessions.get(currentSessionId);
  if (!presence) return;

  const updated: CollaboratorPresence = {
    ...presence,
    ...updates,
    lastSeen: new Date().toISOString(),
  };

  connectedSessions.set(currentSessionId, updated);

  // Broadcast presence update
  broadcastMessage({
    type: "presence",
    projectId,
    userId: user.id,
    sessionId: currentSessionId,
    timestamp: new Date().toISOString(),
    payload: { presence: { ...updates, lastSeen: updated.lastSeen } },
  });
}

/**
 * Get online collaborators for a project
 */
export function getOnlineCollaborators(projectId: string): CollaboratorPresence[] {
  return Array.from(connectedSessions.values());
}

/**
 * Subscribe to collaboration messages
 */
export function subscribeToMessages(
  callback: (message: CollaborationMessage) => void
): () => void {
  messageListeners.add(callback);
  return () => messageListeners.delete(callback);
}

/**
 * Broadcast a message to all listeners
 */
function broadcastMessage(message: CollaborationMessage): void {
  messageListeners.forEach((listener) => {
    try {
      listener(message);
    } catch (error) {
      console.error("Error in message listener:", error);
    }
  });
}

/**
 * Simulate receiving a message (for demo purposes)
 */
export function simulateIncomingMessage(message: CollaborationMessage): void {
  broadcastMessage(message);
}

/**
 * Get pending invitations for current user
 */
export function getInvitations(): ProjectInvitation[] {
  const user = getCurrentUser();
  if (!user?.email) return [];

  const stored = localStorage.getItem(STORAGE_KEYS.INVITATIONS);
  if (!stored) return [];

  try {
    const invitations: ProjectInvitation[] = JSON.parse(stored);
    return invitations.filter(
      (inv) =>
        inv.inviteeEmail === user.email &&
        inv.status === "pending" &&
        new Date(inv.expiresAt) > new Date()
    );
  } catch {
    return [];
  }
}

/**
 * Accept an invitation
 */
export function acceptInvitation(invitationId: string): boolean {
  const user = getCurrentUser();
  if (!user) return false;

  const stored = localStorage.getItem(STORAGE_KEYS.INVITATIONS);
  if (!stored) return false;

  try {
    const invitations: ProjectInvitation[] = JSON.parse(stored);
    const index = invitations.findIndex((inv) => inv.id === invitationId);

    if (index === -1) return false;

    const invitation = invitations[index];

    // Add user to project
    const project = getProject(invitation.projectId);
    if (!project) return false;

    project.collaborators.push({
      userId: user.id,
      user,
      role: invitation.role,
      addedAt: new Date().toISOString(),
      addedBy: invitation.inviterId,
    });

    updateProject(invitation.projectId, { collaborators: project.collaborators });

    // Update invitation status
    invitations[index] = { ...invitation, status: "accepted" };
    localStorage.setItem(STORAGE_KEYS.INVITATIONS, JSON.stringify(invitations));

    return true;
  } catch {
    return false;
  }
}

/**
 * Decline an invitation
 */
export function declineInvitation(invitationId: string): boolean {
  const stored = localStorage.getItem(STORAGE_KEYS.INVITATIONS);
  if (!stored) return false;

  try {
    const invitations: ProjectInvitation[] = JSON.parse(stored);
    const index = invitations.findIndex((inv) => inv.id === invitationId);

    if (index === -1) return false;

    invitations[index] = { ...invitations[index], status: "declined" };
    localStorage.setItem(STORAGE_KEYS.INVITATIONS, JSON.stringify(invitations));

    return true;
  } catch {
    return false;
  }
}

/**
 * Export project for sharing
 */
export function exportProjectForSharing(projectId: string): string | null {
  const project = getProject(projectId);
  if (!project) return null;

  const exportData = {
    name: project.name,
    description: project.description,
    config: project.config,
    exportedAt: new Date().toISOString(),
  };

  return JSON.stringify(exportData, null, 2);
}

/**
 * Import project from shared data
 */
export function importProject(jsonString: string): CollaborationProject | null {
  try {
    const data = JSON.parse(jsonString);

    if (!data.config) {
      throw new Error("Invalid project data: missing config");
    }

    return createProject(data.name || "Imported Project", data.config, data.description);
  } catch (error) {
    console.error("Failed to import project:", error);
    return null;
  }
}
