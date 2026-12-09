import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { initialResumeData, initialDesignConfig } from '../data/defaultResume';
import { auth, googleProvider, isFirebaseConfigured } from '../firebase/config';
import { 
  signInWithPopup, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut as firebaseSignOut, 
  onAuthStateChanged,
  updateProfile as updateFirebaseProfile
} from 'firebase/auth';
import { 
  saveResumeToCloud, 
  getCloudResumes, 
  deleteCloudResume, 
  toggleCloudResumePin,
  subscribeToCloudResumes 
} from '../firebase/firestoreService';

const AuthContext = createContext();

const STORAGE_KEY_USER = 'deepgya_auth_user';
const STORAGE_KEY_RESUMES = 'deepgya_user_resumes';
const STORAGE_KEY_ACTIVE_RESUME = 'deepgya_active_resume_id';
const STORAGE_KEY_AUTO_SYNC = 'deepgya_auto_sync';

const defaultResumes = [
  {
    id: 'cv_fullstack_lead',
    title: 'Full Stack Cloud Architect (Primary)',
    targetRole: 'Full Stack Cloud Architect',
    isPinned: true,
    updatedAt: new Date().toISOString(),
    data: initialResumeData,
    design: initialDesignConfig
  }
];

export function AuthProvider({ children }) {
  // Current user state - clean fresh start (no hardcoded demo user)
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_USER);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.id === 'usr_demo_1') return null; // clear legacy demo user
        return parsed;
      }
      return null;
    } catch {
      return null;
    }
  });

  // Multiple resumes list - start fresh
  const [resumes, setResumes] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_RESUMES);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
      return defaultResumes;
    } catch {
      return defaultResumes;
    }
  });

  // Active resume id
  const [activeResumeId, setActiveResumeId] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_ACTIVE_RESUME);
      return saved || 'cv_fullstack_lead';
    } catch {
      return 'cv_fullstack_lead';
    }
  });

  const [authLoading, setAuthLoading] = useState(true);

  // Auto-Sync & Save System
  const [autoSync, setAutoSync] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_AUTO_SYNC);
      return saved !== 'false'; // default to true
    } catch {
      return true;
    }
  });

  const [saveStatus, setSaveStatus] = useState('saved'); // 'saved' | 'saving' | 'unsaved' | 'offline'
  const [lastSaved, setLastSaved] = useState(() => new Date());
  const autoSaveTimerRef = useRef(null);
  const firestoreUnsubscribeRef = useRef(null);

  const toggleAutoSync = () => {
    setAutoSync(prev => {
      const next = !prev;
      try {
        localStorage.setItem(STORAGE_KEY_AUTO_SYNC, String(next));
      } catch (e) {
        console.error(e);
      }
      return next;
    });
  };

  // Helper: Sync & auto-fill user details and cloud resumes
  const syncUserResumesFromCloud = async (firebaseUser) => {
    if (!firebaseUser) return;

    let firstName = '';
    let lastName = '';
    if (firebaseUser.displayName) {
      const parts = firebaseUser.displayName.trim().split(/\s+/);
      firstName = parts[0] || '';
      lastName = parts.slice(1).join(' ') || '';
    } else if (firebaseUser.email) {
      firstName = firebaseUser.email.split('@')[0];
    }

    const userObj = {
      id: firebaseUser.uid,
      name: firebaseUser.displayName || (firstName ? `${firstName} ${lastName}`.trim() : firebaseUser.email.split('@')[0]),
      email: firebaseUser.email,
      avatar: firebaseUser.photoURL || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
      role: 'Full Stack Cloud Architect',
      isFirebase: true
    };
    setUser(userObj);

    // Fetch cloud resumes from Firestore
    const cloudList = await getCloudResumes(firebaseUser.uid);

    let finalResumes = [];
    if (cloudList && cloudList.length > 0) {
      // Auto-fill logged-in user profile if empty in cloud list
      finalResumes = cloudList.map((cv) => {
        const profile = cv.data?.profile || {};
        const needsName = (!profile.firstName || profile.firstName === 'First') && firstName;
        const needsEmail = (!profile.email) && firebaseUser.email;
        const needsAvatar = (!profile.avatar) && firebaseUser.photoURL;

        if (needsName || needsEmail || needsAvatar) {
          const updated = {
            ...cv,
            data: {
              ...cv.data,
              profile: {
                ...profile,
                firstName: profile.firstName && profile.firstName !== 'First' ? profile.firstName : firstName,
                lastName: profile.lastName && profile.lastName !== 'Last' ? profile.lastName : lastName,
                email: profile.email || firebaseUser.email,
                avatar: profile.avatar || firebaseUser.photoURL || profile.avatar
              }
            }
          };
          // Persist updated profile to cloud
          saveResumeToCloud(firebaseUser.uid, updated);
          return updated;
        }
        return cv;
      });
    } else {
      // First time cloud user: prepare initial resume auto-filled with user details
      const initialCv = {
        ...defaultResumes[0],
        id: `cv_${Date.now()}`,
        updatedAt: new Date().toISOString(),
        data: {
          ...defaultResumes[0].data,
          profile: {
            ...defaultResumes[0].data.profile,
            firstName: firstName || defaultResumes[0].data.profile.firstName || 'Subhadeep',
            lastName: lastName || defaultResumes[0].data.profile.lastName || 'Jana',
            email: firebaseUser.email || defaultResumes[0].data.profile.email,
            avatar: firebaseUser.photoURL || defaultResumes[0].data.profile.avatar
          }
        }
      };
      await saveResumeToCloud(firebaseUser.uid, initialCv);
      finalResumes = [initialCv];
    }

    // Sort: pinned first, then by latest updatedAt
    finalResumes.sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return new Date(b.updatedAt) - new Date(a.updatedAt);
    });

    setResumes(finalResumes);
    setActiveResumeId(finalResumes[0].id);

    // Subscribe to real-time updates from Firestore
    if (firestoreUnsubscribeRef.current) {
      firestoreUnsubscribeRef.current();
    }
    firestoreUnsubscribeRef.current = subscribeToCloudResumes(firebaseUser.uid, (updatedCloudList) => {
      if (updatedCloudList && updatedCloudList.length > 0) {
        setResumes(updatedCloudList);
      }
    });

    return userObj;
  };

  // Online / Offline resilient network listeners
  useEffect(() => {
    const handleOnline = () => {
      if (user?.id) {
        const active = resumes.find(c => c.id === activeResumeId);
        if (active) saveResumeToCloud(user.id, active);
      }
      setSaveStatus('saved');
    };

    const handleOffline = () => {
      setSaveStatus('offline');
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [user?.id, activeResumeId, resumes]);

  // Flush any pending auto-save before closing tab
  useEffect(() => {
    const handleBeforeUnload = () => {
      try {
        localStorage.setItem(STORAGE_KEY_RESUMES, JSON.stringify(resumes));
        localStorage.setItem(STORAGE_KEY_ACTIVE_RESUME, activeResumeId);
      } catch {}
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [resumes, activeResumeId]);

  // 1. Firebase Auth State Listener
  useEffect(() => {
    if (isFirebaseConfigured && auth) {
      const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
        if (firebaseUser) {
          await syncUserResumesFromCloud(firebaseUser);
        }
        setAuthLoading(false);
      });

      return () => {
        unsubscribe();
        if (firestoreUnsubscribeRef.current) {
          firestoreUnsubscribeRef.current();
        }
      };
    } else {
      setAuthLoading(false);
    }
  }, []);

  // Sync to LocalStorage as backup
  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEY_USER);
      }
    } catch (e) {
      console.error(e);
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_RESUMES, JSON.stringify(resumes));
    } catch (e) {
      console.error(e);
    }
  }, [resumes]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_ACTIVE_RESUME, activeResumeId);
    } catch (e) {
      console.error(e);
    }
  }, [activeResumeId]);

  // --- Auth Methods ---

  // 1. Google One-Click Sign In
  const loginWithGoogle = async () => {
    if (isFirebaseConfigured && auth && googleProvider) {
      try {
        const result = await signInWithPopup(auth, googleProvider);
        const fbUser = result.user;
        const userObj = await syncUserResumesFromCloud(fbUser);
        return userObj;
      } catch (error) {
        console.error("Google sign in error:", error);
        throw error;
      }
    } else {
      // Demo Google Sign In simulation if .env keys are not yet configured
      const demoUser = {
        id: 'usr_subha_demo',
        name: 'Subhadeep Jana',
        email: 'subhadeep@deepgya.io',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
        role: 'Full Stack Cloud Architect',
        isFirebase: false
      };
      setUser(demoUser);
      return demoUser;
    }
  };

  // 2. Email / Password Login
  const login = async (email, password) => {
    if (isFirebaseConfigured && auth) {
      try {
        const credential = await signInWithEmailAndPassword(auth, email, password);
        const fbUser = credential.user;
        const userObj = await syncUserResumesFromCloud(fbUser);
        return userObj;
      } catch (error) {
        console.error("Firebase email login error:", error);
        throw error;
      }
    } else {
      // Local fallback
      const newUser = {
        id: `usr_${Date.now()}`,
        name: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
        email,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
        role: 'Member'
      };
      setUser(newUser);
      return newUser;
    }
  };

  // 3. Email / Password Sign Up
  const signup = async (name, email, password) => {
    if (isFirebaseConfigured && auth) {
      try {
        const credential = await createUserWithEmailAndPassword(auth, email, password);
        const fbUser = credential.user;
        await updateFirebaseProfile(fbUser, { displayName: name });
        fbUser.displayName = name;
        const userObj = await syncUserResumesFromCloud(fbUser);
        return userObj;
      } catch (error) {
        console.error("Firebase signup error:", error);
        throw error;
      }
    } else {
      const newUser = {
        id: `usr_${Date.now()}`,
        name,
        email,
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
        role: 'Member'
      };
      setUser(newUser);
      return newUser;
    }
  };

  // 4. Logout
  const logout = async () => {
    if (firestoreUnsubscribeRef.current) {
      firestoreUnsubscribeRef.current();
      firestoreUnsubscribeRef.current = null;
    }
    if (isFirebaseConfigured && auth) {
      await firebaseSignOut(auth);
    }
    setUser(null);
  };

  // --- Multi-CV Operations (with Firestore sync) ---
  const togglePin = async (cvId) => {
    const updated = resumes.map(cv => {
      if (cv.id === cvId) {
        const nextState = !cv.isPinned;
        if (user?.id) toggleCloudResumePin(user.id, cvId, nextState);
        return { ...cv, isPinned: nextState };
      }
      return cv;
    });
    setResumes(updated);
  };

  const duplicateCv = async (cvId) => {
    const source = resumes.find(c => c.id === cvId);
    if (!source) return;

    const newCv = {
      ...source,
      id: `cv_${Date.now()}`,
      title: `${source.title} (Copy)`,
      isPinned: false,
      updatedAt: new Date().toISOString()
    };

    setResumes(prev => [newCv, ...prev]);
    setActiveResumeId(newCv.id);

    if (user?.id) {
      await saveResumeToCloud(user.id, newCv);
    }

    return newCv;
  };

  const deleteCv = async (cvId) => {
    if (resumes.length <= 1) {
      alert("You must keep at least 1 resume.");
      return;
    }
    const filtered = resumes.filter(c => c.id !== cvId);
    setResumes(filtered);
    if (activeResumeId === cvId) {
      setActiveResumeId(filtered[0].id);
    }

    if (user?.id) {
      await deleteCloudResume(user.id, cvId);
    }
  };

  const createNewCvFromProfile = async (title, targetRole = 'Software Engineer', templateId = 'cs-fullstack-pro') => {
    const activeCv = resumes.find(c => c.id === activeResumeId) || resumes[0];
    const newCv = {
      id: `cv_${Date.now()}`,
      title: title || `New Resume #${resumes.length + 1}`,
      targetRole: targetRole,
      isPinned: false,
      updatedAt: new Date().toISOString(),
      data: {
        ...activeCv.data,
        profile: {
          ...activeCv.data.profile,
          jobTitle: targetRole || activeCv.data.profile.jobTitle
        }
      },
      design: {
        ...activeCv.design,
        template: templateId || activeCv.design.template
      }
    };

    setResumes(prev => [newCv, ...prev]);
    setActiveResumeId(newCv.id);

    if (user?.id) {
      await saveResumeToCloud(user.id, newCv);
    }

    return newCv;
  };

  const renameCv = async (cvId, newTitle) => {
    const updated = resumes.map(c => {
      if (c.id === cvId) {
        const item = { ...c, title: newTitle, updatedAt: new Date().toISOString() };
        if (user?.id) saveResumeToCloud(user.id, item);
        return item;
      }
      return c;
    });
    setResumes(updated);
  };

  // Explicit Manual Save to Database (Cloud / Local)
  const saveCurrentCv = async (overrideData, overrideDesign) => {
    setSaveStatus('saving');
    const targetCv = resumes.find(c => c.id === activeResumeId) || resumes[0];
    const updated = {
      ...targetCv,
      data: overrideData || targetCv.data,
      design: overrideDesign || targetCv.design,
      updatedAt: new Date().toISOString()
    };

    // Update in-memory state
    setResumes(prev => prev.map(c => c.id === targetCv.id ? updated : c));

    // Persist immediately to local device database
    try {
      localStorage.setItem(STORAGE_KEY_RESUMES, JSON.stringify(
        resumes.map(c => c.id === targetCv.id ? updated : c)
      ));
    } catch (e) {
      console.warn("Local storage write error:", e);
    }

    // Persist to Firebase Cloud Database if logged in
    if (user?.id) {
      if (!navigator.onLine) {
        setSaveStatus('offline');
        setLastSaved(new Date());
        return { success: true, mode: 'local-offline' };
      }
      try {
        const cloudResult = await saveResumeToCloud(user.id, updated);
        if (cloudResult) {
          setSaveStatus('saved');
          setLastSaved(new Date());
          return { success: true, mode: 'cloud' };
        } else {
          setSaveStatus('saved');
          setLastSaved(new Date());
          return { success: true, mode: 'local' };
        }
      } catch (err) {
        console.error("Cloud save error:", err);
        setSaveStatus('offline');
        setLastSaved(new Date());
        return { success: true, mode: 'local-fallback' };
      }
    } else {
      setSaveStatus('saved');
      setLastSaved(new Date());
      return { success: true, mode: 'local' };
    }
  };

  // Continuous auto-sync with debouncing
  const updateActiveCvContent = (newData, newDesign) => {
    // 1. Immediately update React state for snappy preview
    setResumes(prev => prev.map(c => {
      if (c.id === activeResumeId) {
        return {
          ...c,
          data: newData || c.data,
          design: newDesign || c.design,
          updatedAt: new Date().toISOString()
        };
      }
      return c;
    }));

    // 2. If autoSync is enabled, debounce the database write
    if (autoSync) {
      setSaveStatus('saving');
      if (autoSaveTimerRef.current) {
        clearTimeout(autoSaveTimerRef.current);
      }
      autoSaveTimerRef.current = setTimeout(async () => {
        await saveCurrentCv(newData, newDesign);
      }, 1000);
    } else {
      setSaveStatus('unsaved');
    }
  };

  const activeResume = resumes.find(c => c.id === activeResumeId) || resumes[0];

  return (
    <AuthContext.Provider value={{
      user,
      login,
      loginWithGoogle,
      signup,
      logout,
      resumes,
      activeResume,
      activeResumeId,
      setActiveResumeId,
      togglePin,
      duplicateCv,
      deleteCv,
      createNewCvFromProfile,
      renameCv,
      updateActiveCvContent,
      saveCurrentCv,
      autoSync,
      toggleAutoSync,
      saveStatus,
      lastSaved,
      isFirebaseConfigured,
      authLoading
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
