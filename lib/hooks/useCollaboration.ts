'use client';

// React Hook for Collaboration
// Manages collaboration state and real-time updates

import { useState, useEffect, useCallback, useRef } from "react";
import {
  CollaboratorUser,
  CollaboratorPresence,
  CollaborationProject,
  CollaborationMessage,
  ConfigVersion,
  SyncState,
  ChatMessage,
  CollaboratorRole,
} from "../types/collaboration";
import {
  getCurrentUser,
  setCurrentUser,
  getProjects,
  createProject,
  getProject,
  updateProjectConfig,
  deleteProject,
  getVersionHistory,
  saveVersion,
  restoreVersion,
  addCollaborator,
  removeCollaborator,
  joinSession,
  leaveSession,
  updatePresence,
  getOnlineCollaborators,
  subscribeToMessages,
  getInvitations,
  acceptInvitation,
  declineInvitation,
  exportProjectForSharing,
  importProject,
} from "../services/collaborationService";
import { VideoConfig } from "../types/video-config";

export interface UseCollaborationOptions {
  autoSync?: boolean;
  autoSaveInterval?: number;
  onConflict?: (conflict: { local: VideoConfig; remote: VideoConfig }) => VideoConfig;
}

export interface UseCollaborationReturn {
  // User state
  currentUser: CollaboratorUser | null;
  setUser: (name: string, email?: string) => void;

  // Project state
  projects: CollaborationProject[];
  currentProject: CollaborationProject | null;
  isLoading: boolean;
  error: string | null;

  // Project actions
  createNewProject: (name: string, config?: VideoConfig, description?: string) => CollaborationProject | null;
  openProject: (projectId: string) => boolean;
  closeProject: () => void;
  deleteCurrentProject: () => boolean;
  saveCurrentConfig: (config: VideoConfig, changedPath: string, previousValue: unknown, newValue: unknown) => void;

  // Collaboration state
  collaborators: CollaboratorPresence[];
  isConnected: boolean;
  syncState: SyncState | null;

  // Collaboration actions
  inviteCollaborator: (email: string, role: CollaboratorRole) => boolean;
  removeProjectCollaborator: (userId: string) => boolean;
  updateMyPresence: (updates: Partial<Omit<CollaboratorPresence, "user" | "sessionId">>) => void;

  // Version history
  versionHistory: ConfigVersion[];
  createVersion: (description?: string) => void;
  restoreToVersion: (versionId: string) => boolean;

  // Invitations
  pendingInvitations: ReturnType<typeof getInvitations>;
  acceptProjectInvitation: (invitationId: string) => boolean;
  declineProjectInvitation: (invitationId: string) => boolean;

  // Import/Export
  exportProject: () => string | null;
  importProjectFromJson: (json: string) => CollaborationProject | null;

  // Messages
  messages: CollaborationMessage[];
  chatMessages: ChatMessage[];

  // Refresh
  refresh: () => void;
}

export function useCollaboration(
  options: UseCollaborationOptions = {}
): UseCollaborationReturn {
  const { autoSync = true, autoSaveInterval = 5000 } = options;

  // State
  const [currentUser, setCurrentUserState] = useState<CollaboratorUser | null>(null);
  const [projects, setProjects] = useState<CollaborationProject[]>([]);
  const [currentProject, setCurrentProject] = useState<CollaborationProject | null>(null);
  const [collaborators, setCollaborators] = useState<CollaboratorPresence[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [versionHistory, setVersionHistory] = useState<ConfigVersion[]>([]);
  const [messages, setMessages] = useState<CollaborationMessage[]>([]);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [syncState, _setSyncState] = useState<SyncState | null>(null);
  const [pendingInvitations, setPendingInvitations] = useState<ReturnType<typeof getInvitations>>([]);

  // Refs
  const autoSaveTimerRef = useRef<NodeJS.Timeout | null>(null);
  const lastSavedConfigRef = useRef<string | null>(null);

  // Initialize
  useEffect(() => {
    const user = getCurrentUser();
    setCurrentUserState(user);
    setProjects(getProjects());
    setPendingInvitations(getInvitations());
    setIsLoading(false);
  }, []);

  // Subscribe to messages
  useEffect(() => {
    const unsubscribe = subscribeToMessages((message) => {
      setMessages((prev) => [...prev.slice(-99), message]);

      // Handle different message types
      switch (message.type) {
        case "join":
        case "leave":
        case "presence":
          // Update collaborators list
          if (currentProject?.id === message.projectId) {
            setCollaborators(getOnlineCollaborators(message.projectId));
          }
          break;

        case "sync":
        case "change":
          // Refresh project if it's the current one
          if (currentProject?.id === message.projectId) {
            const updated = getProject(message.projectId);
            if (updated) {
              setCurrentProject(updated);
            }
          }
          break;

        case "chat":
          // Add chat message
          if (currentProject?.id === message.projectId && message.payload) {
            const payload = message.payload as { message: string; mentions?: string[] };
            const sender = collaborators.find(
              (c) => c.user.id === message.userId
            )?.user || { id: message.userId, name: "Unknown", color: "#888" };

            const chatMsg: ChatMessage = {
              id: `chat_${Date.now()}`,
              userId: message.userId,
              user: sender,
              message: payload.message,
              timestamp: message.timestamp,
              mentions: payload.mentions || [],
              read: false,
            };
            setChatMessages((prev) => [...prev, chatMsg]);
          }
          break;
      }
    });

    return () => unsubscribe();
  }, [currentProject?.id, collaborators]);

  // Auto-save timer
  useEffect(() => {
    if (!autoSync || !currentProject) return;

    autoSaveTimerRef.current = setInterval(() => {
      // Check if config changed since last save
      const currentConfigStr = JSON.stringify(currentProject.config);
      if (lastSavedConfigRef.current !== currentConfigStr) {
        saveVersion(
          currentProject.id,
          currentProject.config,
          currentUser?.id || "unknown",
          undefined,
          true
        );
        lastSavedConfigRef.current = currentConfigStr;
      }
    }, autoSaveInterval);

    return () => {
      if (autoSaveTimerRef.current) {
        clearInterval(autoSaveTimerRef.current);
      }
    };
  }, [autoSync, autoSaveInterval, currentProject, currentUser?.id]);

  // User actions
  const setUser = useCallback((name: string, email?: string) => {
    const user = setCurrentUser(name, email);
    setCurrentUserState(user);
  }, []);

  // Project actions
  const createNewProject = useCallback(
    (name: string, config?: VideoConfig, description?: string) => {
      const project = createProject(name, config, description);
      if (project) {
        setProjects((prev) => [...prev, project]);
      }
      return project;
    },
    []
  );

  const openProject = useCallback(
    (projectId: string): boolean => {
      const project = getProject(projectId);
      if (!project) {
        setError("Project not found");
        return false;
      }

      // Join session
      const session = joinSession(projectId);
      if (!session) {
        setError("Failed to join project session");
        return false;
      }

      setCurrentProject(project);
      setCollaborators(getOnlineCollaborators(projectId));
      setVersionHistory(getVersionHistory(projectId));
      setIsConnected(true);
      setError(null);
      lastSavedConfigRef.current = JSON.stringify(project.config);

      return true;
    },
    []
  );

  const closeProject = useCallback(() => {
    if (currentProject) {
      leaveSession(currentProject.id);
    }
    setCurrentProject(null);
    setCollaborators([]);
    setVersionHistory([]);
    setIsConnected(false);
    setChatMessages([]);
    lastSavedConfigRef.current = null;
  }, [currentProject]);

  const deleteCurrentProject = useCallback((): boolean => {
    if (!currentProject) return false;

    const success = deleteProject(currentProject.id);
    if (success) {
      closeProject();
      setProjects((prev) => prev.filter((p) => p.id !== currentProject.id));
    }
    return success;
  }, [currentProject, closeProject]);

  const saveCurrentConfig = useCallback(
    (config: VideoConfig, changedPath: string, previousValue: unknown, newValue: unknown) => {
      if (!currentProject) return;

      const updated = updateProjectConfig(
        currentProject.id,
        config,
        changedPath,
        previousValue,
        newValue
      );

      if (updated) {
        setCurrentProject(updated);
        lastSavedConfigRef.current = JSON.stringify(config);
      }
    },
    [currentProject]
  );

  // Collaboration actions
  const inviteCollaborator = useCallback(
    (email: string, role: CollaboratorRole): boolean => {
      if (!currentProject || !currentUser) return false;

      // In a real app, this would send an email invitation
      // For demo, we'll create a mock user
      const mockUser: CollaboratorUser = {
        id: `user_${Date.now()}`,
        name: email.split("@")[0],
        email,
        color: "#" + Math.floor(Math.random() * 16777215).toString(16),
      };

      return addCollaborator(currentProject.id, mockUser, role);
    },
    [currentProject, currentUser]
  );

  const removeProjectCollaborator = useCallback(
    (userId: string): boolean => {
      if (!currentProject) return false;
      return removeCollaborator(currentProject.id, userId);
    },
    [currentProject]
  );

  const updateMyPresence = useCallback(
    (updates: Partial<Omit<CollaboratorPresence, "user" | "sessionId">>) => {
      if (!currentProject) return;
      updatePresence(currentProject.id, updates);
    },
    [currentProject]
  );

  // Version actions
  const createVersion = useCallback(
    (description?: string) => {
      if (!currentProject || !currentUser) return;

      const version = saveVersion(
        currentProject.id,
        currentProject.config,
        currentUser.id,
        description || `Manual save at ${new Date().toLocaleString()}`,
        false
      );

      setVersionHistory((prev) => [...prev, version]);
    },
    [currentProject, currentUser]
  );

  const restoreToVersion = useCallback(
    (versionId: string): boolean => {
      if (!currentProject) return false;

      const restored = restoreVersion(currentProject.id, versionId);
      if (restored) {
        setCurrentProject(restored);
        return true;
      }
      return false;
    },
    [currentProject]
  );

  // Invitation actions
  const acceptProjectInvitation = useCallback(
    (invitationId: string): boolean => {
      const success = acceptInvitation(invitationId);
      if (success) {
        setPendingInvitations(getInvitations());
        setProjects(getProjects());
      }
      return success;
    },
    []
  );

  const declineProjectInvitation = useCallback(
    (invitationId: string): boolean => {
      const success = declineInvitation(invitationId);
      if (success) {
        setPendingInvitations(getInvitations());
      }
      return success;
    },
    []
  );

  // Import/Export
  const exportProject = useCallback((): string | null => {
    if (!currentProject) return null;
    return exportProjectForSharing(currentProject.id);
  }, [currentProject]);

  const importProjectFromJson = useCallback(
    (json: string): CollaborationProject | null => {
      const project = importProject(json);
      if (project) {
        setProjects((prev) => [...prev, project]);
      }
      return project;
    },
    []
  );

  // Refresh
  const refresh = useCallback(() => {
    setProjects(getProjects());
    setPendingInvitations(getInvitations());
    if (currentProject) {
      const updated = getProject(currentProject.id);
      if (updated) {
        setCurrentProject(updated);
        setVersionHistory(getVersionHistory(updated.id));
      }
    }
  }, [currentProject]);

  return {
    // User state
    currentUser,
    setUser,

    // Project state
    projects,
    currentProject,
    isLoading,
    error,

    // Project actions
    createNewProject,
    openProject,
    closeProject,
    deleteCurrentProject,
    saveCurrentConfig,

    // Collaboration state
    collaborators,
    isConnected,
    syncState,

    // Collaboration actions
    inviteCollaborator,
    removeProjectCollaborator,
    updateMyPresence,

    // Version history
    versionHistory,
    createVersion,
    restoreToVersion,

    // Invitations
    pendingInvitations,
    acceptProjectInvitation,
    declineProjectInvitation,

    // Import/Export
    exportProject,
    importProjectFromJson,

    // Messages
    messages,
    chatMessages,

    // Refresh
    refresh,
  };
}
