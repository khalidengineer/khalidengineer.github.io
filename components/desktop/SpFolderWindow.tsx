"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Eye,
  EyeOff,
  FileText,
  FolderLock,
  Lock,
  Plus,
  ShieldCheck,
  Trash2,
  Unlock,
} from "lucide-react";
import { DesktopIconArtwork } from "@/components/icons/DesktopIcons";

interface VaultBlob {
  salt: string;
  iv: string;
  iterations: number;
  data: string;
}

interface UnlockedManifest {
  v: number;
  folder: string;
  status: string;
  welcomeTitle: string;
  welcomeSubtitle: string;
}

interface EncryptedNote {
  id: string;
  title: string;
  content: string;
  updatedAt: string;
}

interface StoredEncryptedNotes {
  iv: string;
  data: string;
}

const VAULT_CONFIG: VaultBlob = {
  salt: "f4ujsxm3sYdWFI089aKBLw==",
  iv: "/LmzoCpHJjaULX5c",
  iterations: 210000,
  data: "brpp49oPLVU6LO8qjzHl5vv5f6Hi/ByutI0/mk8ZG3euE26yJcb/2UEdX927XJcmfmUxPwoycw45zOCtXHy4ykDeZZOUw7PimlvH6tD7MPiE/FmQdY98yWxuHoPzGcYtvbkSvK5TAsBKVAQOWkodQTk1dPLTdxXvtjI0LknGrkPwBqRQV+fli43lQaRiBnG31Us2vDWHhsKO3mCvK7tWPzlciXyGOQ==",
};

const NOTES_STORAGE_KEY = "sp_vault_notes_v1";

function base64ToBytes(b64: string): Uint8Array<ArrayBuffer> {
  const binary = atob(b64);
  const buffer = new ArrayBuffer(binary.length);
  const bytes = new Uint8Array(buffer);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

/** Derives a non-extractable AES-256-GCM key from the user's password via PBKDF2-SHA256. */
async function deriveVaultKey(password: string): Promise<CryptoKey> {
  const enc = new TextEncoder();
  const baseKey = await window.crypto.subtle.importKey(
    "raw",
    enc.encode(password),
    "PBKDF2",
    false,
    ["deriveKey"]
  );
  return window.crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: base64ToBytes(VAULT_CONFIG.salt),
      iterations: VAULT_CONFIG.iterations,
      hash: "SHA-256",
    },
    baseKey,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"]
  );
}

async function decryptManifest(key: CryptoKey): Promise<UnlockedManifest> {
  const plaintext = await window.crypto.subtle.decrypt(
    {
      name: "AES-GCM",
      iv: base64ToBytes(VAULT_CONFIG.iv),
    },
    key,
    base64ToBytes(VAULT_CONFIG.data)
  );
  const json = new TextDecoder().decode(plaintext);
  return JSON.parse(json) as UnlockedManifest;
}

async function loadEncryptedNotes(key: CryptoKey): Promise<EncryptedNote[]> {
  try {
    const raw = window.localStorage.getItem(NOTES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as StoredEncryptedNotes;
    if (!parsed?.iv || !parsed?.data) return [];
    const plaintext = await window.crypto.subtle.decrypt(
      { name: "AES-GCM", iv: base64ToBytes(parsed.iv) },
      key,
      base64ToBytes(parsed.data)
    );
    const notes = JSON.parse(new TextDecoder().decode(plaintext));
    return Array.isArray(notes) ? (notes as EncryptedNote[]) : [];
  } catch {
    return [];
  }
}

async function saveEncryptedNotes(
  key: CryptoKey,
  notes: EncryptedNote[]
): Promise<void> {
  const iv = window.crypto.getRandomValues(new Uint8Array(12));
  const encoded = new TextEncoder().encode(JSON.stringify(notes));
  const ciphertext = await window.crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    encoded
  );
  const payload: StoredEncryptedNotes = {
    iv: bytesToBase64(iv),
    data: bytesToBase64(new Uint8Array(ciphertext)),
  };
  window.localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(payload));
}

export const SpFolderWindow = React.memo(function SpFolderWindow() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [unlocking, setUnlocking] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [manifest, setManifest] = useState<UnlockedManifest | null>(null);
  const [notes, setNotes] = useState<EncryptedNote[]>([]);
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);
  const [creatingNote, setCreatingNote] = useState(false);
  const [noteTitle, setNoteTitle] = useState("");
  const [noteContent, setNoteContent] = useState("");

  const aesKeyRef = useRef<CryptoKey | null>(null);

  useEffect(() => {
    return () => {
      aesKeyRef.current = null;
    };
  }, []);

  const handleLock = () => {
    aesKeyRef.current = null;
    setManifest(null);
    setNotes([]);
    setSelectedNoteId(null);
    setCreatingNote(false);
    setNoteTitle("");
    setNoteContent("");
    setPassword("");
    setShowPassword(false);
    setErrorMsg(null);
  };

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password || unlocking) return;

    if (typeof window === "undefined" || !window.crypto?.subtle) {
      setErrorMsg("Web Crypto API requires HTTPS or localhost to unlock.");
      return;
    }

    setUnlocking(true);
    setErrorMsg(null);

    try {
      const key = await deriveVaultKey(password);
      const unlocked = await decryptManifest(key);
      const savedNotes = await loadEncryptedNotes(key);
      aesKeyRef.current = key;
      setManifest(unlocked);
      setNotes(savedNotes);
      setPassword("");
      setShowPassword(false);
    } catch {
      setErrorMsg("Incorrect password. Please try again.");
      setPassword("");
    } finally {
      setUnlocking(false);
    }
  };

  const handleSaveNewNote = async (e: React.FormEvent) => {
    e.preventDefault();
    const key = aesKeyRef.current;
    if (!key) return;
    const trimmedTitle = noteTitle.trim();
    if (!trimmedTitle) return;

    const nextNote: EncryptedNote = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title: trimmedTitle,
      content: noteContent.trim(),
      updatedAt: new Date().toLocaleString(),
    };
    const nextNotes = [nextNote, ...notes];
    await saveEncryptedNotes(key, nextNotes);
    setNotes(nextNotes);
    setSelectedNoteId(nextNote.id);
    setCreatingNote(false);
    setNoteTitle("");
    setNoteContent("");
  };

  const handleDeleteNote = async (id: string) => {
    const key = aesKeyRef.current;
    if (!key) return;
    const nextNotes = notes.filter((n) => n.id !== id);
    await saveEncryptedNotes(key, nextNotes);
    setNotes(nextNotes);
    if (selectedNoteId === id) {
      setSelectedNoteId(null);
    }
  };

  if (!manifest) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-[#F5F8FC] p-5 select-none">
        <form
          onSubmit={handleUnlock}
          className="w-full max-w-[360px] rounded-[10px] bg-white border border-slate-200/90 shadow-[0_12px_32px_rgba(15,23,42,0.08)] p-6 space-y-4"
        >
          <div className="flex flex-col items-center text-center gap-2">
            <div className="w-14 h-14 rounded-full bg-[#EFF5FC] border border-[#0067C0]/15 flex items-center justify-center">
              <DesktopIconArtwork name="sp-folder" width={38} height={38} alt="SP" />
            </div>
            <div>
              <h2 className="text-[16px] font-semibold text-[#17202B] flex items-center justify-center gap-1.5">
                <FolderLock className="w-4 h-4 text-[#0067C0]" />
                <span>SP — Locked Folder</span>
              </h2>
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="sp-folder-password"
              className="block text-[12px] font-medium text-slate-700"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="sp-folder-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errorMsg) setErrorMsg(null);
                }}
                autoFocus
                autoComplete="off"
                spellCheck={false}
                placeholder="Enter folder password"
                className="w-full h-10 pl-3 pr-10 rounded-[6px] bg-[#F8FAFC] border border-slate-300 focus:border-[#0067C0] focus:bg-white focus:outline-none text-[13.5px] text-[#17202B] transition-colors"
              />
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded text-slate-500 hover:text-slate-700 hover:bg-slate-200/60 transition-colors"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
            {errorMsg && (
              <p
                role="alert"
                className="text-[12px] font-medium text-[#C42B1C] pt-0.5"
              >
                {errorMsg}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={unlocking || !password}
            className="w-full h-9 rounded-[6px] bg-[#0067C0] hover:bg-[#005AA8] disabled:opacity-50 disabled:cursor-not-allowed text-white text-[13px] font-medium inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Unlock className="w-3.5 h-3.5" />
            <span>{unlocking ? "Decrypting..." : "Unlock Folder"}</span>
          </button>
        </form>
      </div>
    );
  }

  const selectedNote = notes.find((n) => n.id === selectedNoteId) ?? null;

  return (
    <div className="flex flex-col h-full bg-white text-[13px] text-[#17202B]">
      {/* Explorer toolbar */}
      <div className="px-3 py-2 bg-[#F7F9FC] border-b border-slate-200 flex items-center justify-between gap-2 flex-wrap shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <DesktopIconArtwork name="sp-folder" width={20} height={20} alt="" />
          <span className="text-[12.5px] text-slate-600 truncate">
            Desktop &gt; <strong className="text-[#17202B]">{manifest.folder}</strong>
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-medium">
            <ShieldCheck className="w-3 h-3" />
            Unlocked
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setCreatingNote(true);
              setSelectedNoteId(null);
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[5px] bg-[#0067C0] hover:bg-[#005AA8] text-white text-[12px] font-medium transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New File</span>
          </button>
          <button
            type="button"
            onClick={handleLock}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[5px] bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 text-[12px] font-medium transition-colors"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Lock</span>
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 min-h-0 flex flex-col sm:flex-row overflow-hidden">
        <div className="flex-1 p-4 overflow-y-auto">
          <div className="mb-3 pb-2 border-b border-slate-100 flex items-center justify-between gap-2">
            <div>
              <div className="text-[13.5px] font-semibold text-[#17202B]">
                {manifest.welcomeTitle}
              </div>
              <div className="text-[11.5px] text-slate-500">
                {manifest.welcomeSubtitle}
              </div>
            </div>
            <span className="text-[11.5px] text-slate-400">
              {notes.length} {notes.length === 1 ? "item" : "items"}
            </span>
          </div>

          {creatingNote && (
            <form
              onSubmit={handleSaveNewNote}
              className="mb-4 p-3.5 rounded-[8px] border border-[#0067C0]/30 bg-[#F7FAFE] space-y-2.5"
            >
              <div className="text-[12.5px] font-semibold text-[#0067C0]">
                Create Encrypted File
              </div>
              <input
                type="text"
                value={noteTitle}
                onChange={(e) => setNoteTitle(e.target.value)}
                placeholder="File name (e.g. Private Notes.txt)"
                autoFocus
                className="w-full h-8 px-2.5 rounded-[5px] bg-white border border-slate-300 focus:border-[#0067C0] focus:outline-none text-[12.5px]"
              />
              <textarea
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
                placeholder="Write encrypted content..."
                rows={4}
                className="w-full p-2.5 rounded-[5px] bg-white border border-slate-300 focus:border-[#0067C0] focus:outline-none text-[12.5px] resize-y"
              />
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setCreatingNote(false);
                    setNoteTitle("");
                    setNoteContent("");
                  }}
                  className="px-3 py-1 rounded-[5px] border border-slate-300 bg-white hover:bg-slate-50 text-[12px]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!noteTitle.trim()}
                  className="px-3 py-1 rounded-[5px] bg-[#0067C0] hover:bg-[#005AA8] disabled:opacity-50 text-white text-[12px] font-medium"
                >
                  Save Encrypted
                </button>
              </div>
            </form>
          )}

          {notes.length === 0 && !creatingNote ? (
            <div className="py-12 flex flex-col items-center justify-center text-center text-slate-500 gap-2">
              <DesktopIconArtwork name="sp-folder" width={48} height={48} alt="" />
              <div className="text-[13.5px] font-medium text-slate-700">
                Folder is unlocked and ready
              </div>
              <p className="text-[12px] max-w-xs text-slate-500">
                Click <strong>New File</strong> above to store AES-256-GCM encrypted notes inside SP, or click <strong>Lock</strong> when finished.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {notes.map((note) => {
                const isSelected = note.id === selectedNoteId;
                return (
                  <div
                    key={note.id}
                    className={`flex items-center justify-between gap-2 p-2.5 rounded-[6px] border transition-colors ${
                      isSelected
                        ? "border-[#0067C0] bg-[#EFF5FC]"
                        : "border-slate-200/80 hover:bg-slate-50"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setCreatingNote(false);
                        setSelectedNoteId(note.id);
                      }}
                      className="flex items-center gap-2.5 min-w-0 flex-1 text-left"
                    >
                      <FileText className="w-5 h-5 text-[#0067C0] shrink-0" />
                      <div className="min-w-0">
                        <div className="font-medium truncate">{note.title}</div>
                        <div className="text-[11px] text-slate-400 truncate">
                          {note.updatedAt}
                        </div>
                      </div>
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete ${note.title}`}
                      onClick={() => handleDeleteNote(note.id)}
                      className="p-1.5 rounded hover:bg-red-50 text-slate-400 hover:text-[#C42B1C] transition-colors shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {selectedNote && !creatingNote && (
            <div className="mt-4 p-3.5 rounded-[8px] border border-slate-200 bg-[#FAFBFD] select-text">
              <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-slate-200">
                <span className="font-semibold text-[13px] truncate">
                  {selectedNote.title}
                </span>
                <span className="text-[11px] text-slate-400 shrink-0">
                  {selectedNote.updatedAt}
                </span>
              </div>
              <pre className="whitespace-pre-wrap font-sans text-[12.5px] text-slate-700 leading-relaxed">
                {selectedNote.content || "(Empty file)"}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
});
