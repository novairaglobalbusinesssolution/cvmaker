import { 
  collection, doc, setDoc, getDocs, deleteDoc, 
  onSnapshot, query, orderBy, serverTimestamp 
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from './config';

/**
 * Helper to restore local device-only data (like uploaded images) onto cloud resumes
 */
function attachLocalData(docId, docData) {
  if (!docData) return docData;
  try {
    const localAvatar = localStorage.getItem(`deepgya_local_avatar_${docId}`);
    if (localAvatar) {
      if (!docData.data) docData.data = {};
      if (!docData.data.profile) docData.data.profile = {};
      // If cloud document does not have a web URL, or had local avatar flag, re-attach local uploaded image
      if (!docData.data.profile.avatar || docData.data.profile.avatarSource === 'local' || docData.data.profile.hasLocalAvatar) {
        docData.data.profile.avatar = localAvatar;
        docData.data.profile.avatarSource = 'local';
      }
    }
  } catch (e) {
    console.warn("attachLocalData error:", e);
  }
  return docData;
}

/**
 * Save or update a resume in Firestore for a given user.
 * Note: Uploaded image files (base64 data URIs) are stored LOCALLY on the device
 * and are NEVER stored in Firebase database, keeping Firestore docs light & fast.
 * Web URLs (http/https) ARE stored in Firestore.
 */
export async function saveResumeToCloud(userId, resume) {
  if (!isFirebaseConfigured || !db || !userId) return null;
  try {
    const resumeRef = doc(db, 'users', userId, 'resumes', resume.id);
    
    // Deep clone to safely sanitize payload
    const payload = JSON.parse(JSON.stringify(resume));
    payload.updatedAt = new Date().toISOString();
    payload.cloudTimestamp = serverTimestamp();

    const avatar = payload.data?.profile?.avatar;
    if (avatar && (avatar.startsWith('data:image') || payload.data?.profile?.avatarSource === 'local')) {
      // 1. Store uploaded image in local device storage
      try {
        localStorage.setItem(`deepgya_local_avatar_${resume.id}`, avatar);
      } catch (err) {
        console.warn("Local avatar storage error:", err);
      }
      // 2. EXCLUDE uploaded image from Firebase database
      payload.data.profile.avatar = '';
      payload.data.profile.hasLocalAvatar = true;
      payload.data.profile.avatarSource = 'local';
    } else if (avatar && (avatar.startsWith('http://') || avatar.startsWith('https://'))) {
      // Image URL is stored in Firebase cloud database
      payload.data.profile.avatarSource = 'url';
      payload.data.profile.hasLocalAvatar = false;
      try {
        localStorage.removeItem(`deepgya_local_avatar_${resume.id}`);
      } catch {}
    }

    await setDoc(resumeRef, payload, { merge: true });
    return true;
  } catch (error) {
    console.error("Firestore saveResume error:", error);
    return false;
  }
}

/**
 * Fetch all resumes of a user from Firestore
 */
export async function getCloudResumes(userId) {
  if (!isFirebaseConfigured || !db || !userId) return [];
  try {
    const resumesRef = collection(db, 'users', userId, 'resumes');
    const snapshot = await getDocs(resumesRef);
    return snapshot.docs.map(doc => {
      const docData = { id: doc.id, ...doc.data() };
      return attachLocalData(doc.id, docData);
    });
  } catch (error) {
    console.error("Firestore getCloudResumes error:", error);
    return [];
  }
}

/**
 * Real-time listener for user resumes
 */
export function subscribeToCloudResumes(userId, onUpdate) {
  if (!isFirebaseConfigured || !db || !userId) return () => {};
  try {
    const resumesRef = collection(db, 'users', userId, 'resumes');
    return onSnapshot(resumesRef, (snapshot) => {
      const list = snapshot.docs.map(doc => {
        const docData = { id: doc.id, ...doc.data() };
        return attachLocalData(doc.id, docData);
      });
      onUpdate(list);
    }, (error) => {
      console.warn("Firestore onSnapshot error:", error);
    });
  } catch (error) {
    console.error("Firestore subscription setup error:", error);
    return () => {};
  }
}

/**
 * Delete a resume from Firestore and cleanup local device cache
 */
export async function deleteCloudResume(userId, resumeId) {
  if (!isFirebaseConfigured || !db || !userId) return false;
  try {
    const resumeRef = doc(db, 'users', userId, 'resumes', resumeId);
    await deleteDoc(resumeRef);
    try {
      localStorage.removeItem(`deepgya_local_avatar_${resumeId}`);
    } catch {}
    return true;
  } catch (error) {
    console.error("Firestore delete error:", error);
    return false;
  }
}

/**
 * Toggle pin status in Firestore
 */
export async function toggleCloudResumePin(userId, resumeId, isPinned) {
  if (!isFirebaseConfigured || !db || !userId) return false;
  try {
    const resumeRef = doc(db, 'users', userId, 'resumes', resumeId);
    await setDoc(resumeRef, { isPinned, updatedAt: new Date().toISOString() }, { merge: true });
    return true;
  } catch (error) {
    console.error("Firestore togglePin error:", error);
    return false;
  }
}
