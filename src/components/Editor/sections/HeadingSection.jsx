import React, { useState } from 'react';
import {
  User, ChevronUp, ChevronDown, Upload, Link, Trash2,
  Image as ImageIcon, Eye, EyeOff, HardDrive, Cloud, ShieldAlert, AlertCircle
} from 'lucide-react';

/**
 * 1. <HeadingSection />
 * Collects Full Name, Phone, Email, City/State, LinkedIn, Portfolio/Website, GitHub.
 * Enforces email & phone validation and disables/hides Profile Photo when ATS-Strict mode is active.
 */
export default function HeadingSection({
  profile = {},
  onUpdateProfile,
  setData,
  isOpen,
  onToggle,
  isAtsStrict = false,
  errors = {}
}) {
  const [photoInputMode, setPhotoInputMode] = useState(() =>
    profile.avatar?.startsWith('http') ? 'url' : 'upload'
  );

  // Client-side image compressor for non-ATS visual templates
  const compressAndResizeImage = (file, maxWidth = 380, maxHeight = 380, quality = 0.86) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target.result;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;
          if (width > height && width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          } else if (height > maxHeight) {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
          canvas.width = width;
          canvas.height = height;
          canvas.getContext('2d').drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', quality));
        };
        img.onerror = (err) => reject(err);
      };
      reader.onerror = (err) => reject(err);
    });
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressedDataUrl = await compressAndResizeImage(file);
      setData((prev) => ({
        ...prev,
        profile: {
          ...prev.profile,
          avatar: compressedDataUrl,
          avatarSource: 'local',
          showAvatar: true
        }
      }));
    } catch (err) {
      console.error('Image processing error:', err);
      alert('Failed to process image. Please choose a valid image file.');
    }
  };

  const handleRemovePhoto = () => {
    setData((prev) => ({
      ...prev,
      profile: { ...prev.profile, avatar: '', avatarSource: null }
    }));
  };

  const handleUrlChange = (url) => {
    setData((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        avatar: url,
        avatarSource: url.trim().startsWith('http') ? 'url' : url.trim() ? 'local' : null,
        showAvatar: true
      }
    }));
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden transition-all">
      <button
        type="button"
        onClick={onToggle}
        className="w-full px-5 py-3.5 flex items-center justify-between text-left hover:bg-slate-50/80 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
            <User className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
              <span>1. Heading &amp; Contact Information</span>
              {(errors.name || errors.email || errors.phone) && (
                <AlertCircle className="w-3.5 h-3.5 text-rose-500" />
              )}
            </h3>
            <p className="text-xs text-slate-500">
              Full name, phone, email, city/state &amp; plain-text links (placed in CV body, not header/footer)
            </p>
          </div>
        </div>
        {isOpen ? (
          <ChevronUp className="w-4 h-4 text-slate-400" />
        ) : (
          <ChevronDown className="w-4 h-4 text-slate-400" />
        )}
      </button>

      {isOpen && (
        <div className="px-5 pb-5 pt-2 border-t border-slate-100 space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                First Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={profile.firstName || ''}
                onChange={(e) => onUpdateProfile('firstName', e.target.value)}
                className={`w-full text-xs px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 bg-white ${
                  errors.name
                    ? 'border-rose-300 focus:ring-rose-500/20 focus:border-rose-500'
                    : 'border-slate-200 focus:ring-blue-500/20 focus:border-blue-500'
                }`}
                placeholder="e.g. Jane"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Last Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={profile.lastName || ''}
                onChange={(e) => onUpdateProfile('lastName', e.target.value)}
                className={`w-full text-xs px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 bg-white ${
                  errors.name
                    ? 'border-rose-300 focus:ring-rose-500/20 focus:border-rose-500'
                    : 'border-slate-200 focus:ring-blue-500/20 focus:border-blue-500'
                }`}
                placeholder="e.g. Smith"
              />
            </div>
          </div>
          {errors.name && (
            <p className="text-[11px] text-rose-600 font-medium -mt-2">{errors.name}</p>
          )}

          {!isAtsStrict && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center justify-between">
                <span>Professional Title / Tagline</span>
                <span className="text-[10px] text-blue-600 font-normal">Visible under your name on visual templates</span>
              </label>
              <input
                type="text"
                value={profile.jobTitle || ''}
                onChange={(e) => onUpdateProfile('jobTitle', e.target.value)}
                className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                placeholder="e.g. Entry-Level Software Developer"
              />
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Professional Email <span className="text-rose-500">*</span>
              </label>
              <input
                type="email"
                value={profile.email || ''}
                onChange={(e) => onUpdateProfile('email', e.target.value)}
                className={`w-full text-xs px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 bg-white ${
                  errors.email
                    ? 'border-rose-300 focus:ring-rose-500/20 focus:border-rose-500'
                    : 'border-slate-200 focus:ring-blue-500/20 focus:border-blue-500'
                }`}
                placeholder="jane.smith@email.com"
              />
              {errors.email && (
                <p className="text-[11px] text-rose-600 mt-1">{errors.email}</p>
              )}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Phone Number <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={profile.phone || ''}
                onChange={(e) => onUpdateProfile('phone', e.target.value)}
                className={`w-full text-xs px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 bg-white ${
                  errors.phone
                    ? 'border-rose-300 focus:ring-rose-500/20 focus:border-rose-500'
                    : 'border-slate-200 focus:ring-blue-500/20 focus:border-blue-500'
                }`}
                placeholder="+1 (555) 234-5678"
              />
              {errors.phone && (
                <p className="text-[11px] text-rose-600 mt-1">{errors.phone}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">City / State</label>
              <input
                type="text"
                value={profile.location || ''}
                onChange={(e) => onUpdateProfile('location', e.target.value)}
                className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                placeholder="Austin, TX"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Portfolio / Website (Optional)</label>
              <input
                type="text"
                value={profile.website || ''}
                onChange={(e) => onUpdateProfile('website', e.target.value)}
                className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                placeholder="https://janesmith.dev"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">LinkedIn URL (Optional)</label>
              <input
                type="text"
                value={profile.linkedin || ''}
                onChange={(e) => onUpdateProfile('linkedin', e.target.value)}
                className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                placeholder="linkedin.com/in/janesmith-dev"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">GitHub URL (Optional)</label>
              <input
                type="text"
                value={profile.github || ''}
                onChange={(e) => onUpdateProfile('github', e.target.value)}
                className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                placeholder="github.com/janesmith"
              />
            </div>
          </div>

          {/* Profile Photo Controls — Mandatory Disabled & Hidden Notice in ATS-Strict Mode */}
          {isAtsStrict ? (
            <div className="bg-slate-100 border border-slate-300 rounded-xl p-3 flex items-start gap-2.5 text-xs text-slate-700">
              <ShieldAlert className="w-4 h-4 text-slate-600 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-slate-900">Profile Photo Disabled (ATS-Strict Rule)</div>
                <p className="text-[11px] text-slate-600 mt-0.5">
                  Photos and signature fields are strictly excluded in ATS-Strict Pro templates so applicant tracking parsers read 100% cleanly.
                </p>
              </div>
            </div>
          ) : (
            <div className="bg-slate-50/80 border border-slate-200/90 rounded-xl p-3.5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <ImageIcon className="w-4 h-4 text-slate-700" />
                  <span className="text-xs font-bold text-slate-800">Profile Photo</span>
                </div>
                <button
                  type="button"
                  onClick={() => onUpdateProfile('showAvatar', profile.showAvatar === false ? true : false)}
                  className={`text-xs px-2.5 py-1 rounded-full font-semibold flex items-center gap-1.5 transition ${
                    profile.showAvatar !== false && profile.avatar
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                      : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
                  }`}
                >
                  {profile.showAvatar !== false && profile.avatar ? (
                    <>
                      <Eye className="w-3 h-3 text-emerald-600" />
                      <span>Visible on CV</span>
                    </>
                  ) : (
                    <>
                      <EyeOff className="w-3 h-3 text-slate-500" />
                      <span>Hidden</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex bg-slate-200/80 p-0.5 rounded-lg text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setPhotoInputMode('upload')}
                  className={`flex-1 py-1.5 rounded-md flex items-center justify-center gap-1.5 transition ${
                    photoInputMode === 'upload'
                      ? 'bg-white text-blue-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Image</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPhotoInputMode('url')}
                  className={`flex-1 py-1.5 rounded-md flex items-center justify-center gap-1.5 transition ${
                    photoInputMode === 'url'
                      ? 'bg-white text-blue-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Link className="w-3.5 h-3.5" />
                  <span>Image URL</span>
                </button>
              </div>

              {profile.avatar && (
                <div className="flex items-center gap-3 p-2.5 bg-white rounded-lg border border-slate-200 shadow-2xs">
                  <img
                    src={profile.avatar}
                    alt="Profile"
                    crossOrigin="anonymous"
                    className="w-12 h-12 rounded-lg object-cover border border-slate-300 flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {profile.avatar?.startsWith('data:image') || profile.avatarSource === 'local' ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-300">
                          <HardDrive className="w-2.5 h-2.5 text-amber-600" />
                          Local Database (Device Only)
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-blue-50 text-blue-800 border border-blue-300">
                          <Cloud className="w-2.5 h-2.5 text-blue-600" />
                          Firebase Database (Cloud URL)
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500 truncate mt-1">
                      {profile.avatar?.startsWith('data:image') || profile.avatarSource === 'local'
                        ? 'Image saved locally on this device (Not stored in Firebase)'
                        : profile.avatar}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleRemovePhoto}
                    className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
                    title="Remove Photo"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}

              {photoInputMode === 'upload' ? (
                <div>
                  <label
                    htmlFor="avatar-file-input"
                    className="flex flex-col items-center justify-center p-3 border-2 border-dashed border-slate-300 hover:border-blue-500 rounded-xl bg-white hover:bg-blue-50/40 cursor-pointer transition text-center group"
                  >
                    <Upload className="w-5 h-5 text-slate-400 group-hover:text-blue-600 mb-1 transition" />
                    <span className="text-xs font-bold text-slate-700 group-hover:text-blue-600">
                      {profile.avatar ? 'Click to change photo' : 'Select or drop image file'}
                    </span>
                    <span className="text-[10px] text-slate-400 mt-0.5">
                      JPG, PNG, WebP • Stored in device local database only
                    </span>
                    <input
                      id="avatar-file-input"
                      type="file"
                      accept="image/png, image/jpeg, image/webp, image/gif"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              ) : (
                <div className="space-y-1.5">
                  <input
                    type="url"
                    placeholder="https://example.com/my-photo.jpg"
                    value={profile.avatar && !profile.avatar.startsWith('data:') ? profile.avatar : ''}
                    onChange={(e) => handleUrlChange(e.target.value)}
                    className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                  />
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
