import React, { useRef, useState } from 'react';
import { Download, Upload, FolderSync, FileCode, FolderCheck, HardDrive } from 'lucide-react';
import { VaultData } from '../types';
import {
  getAllVaultFiles,
  importVaultFiles,
  resetModularVault,
  selectLocalVaultFolder,
  getActiveFolderName,
  FileEntry,
} from '../services/vaultStorage';

interface SyncthingModalProps {
  isOpen: boolean;
  onClose: () => void;
  vaultData: VaultData;
  onRefreshData: () => void;
}

export const SyncthingVaultModal: React.FC<SyncthingModalProps> = ({
  isOpen,
  onClose,
  vaultData,
  onRefreshData,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importStatus, setImportStatus] = useState<string | null>(null);

  if (!isOpen) return null;

  const vaultFiles = getAllVaultFiles();
  const activeFolderName = getActiveFolderName();

  // Trigger Native Directory Picker
  const handleSelectFolder = async () => {
    setImportStatus('Opening native folder picker...');
    const result = await selectLocalVaultFolder();
    if (result.success) {
      setImportStatus(`✅ Connected to local folder "${result.folderName}". Synced ${result.count} files!`);
      onRefreshData();
    } else {
      setImportStatus(`⚠️ ${result.error}`);
    }
  };

  // Export Folder Manifest / Multi-file download as JSON Bundle
  const handleExportVaultFolder = () => {
    const bundle = {
      _vaultType: 'khata_modular_folder_v2',
      exportedAt: new Date().toISOString(),
      fileCount: vaultFiles.length,
      files: vaultFiles,
    };

    const jsonStr = JSON.stringify(bundle, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `KhataVault_FolderExport_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Fault-Tolerant Multi-file Import
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0) return;

    const file = fileList[0];
    const reader = new FileReader();
    reader.onload = event => {
      try {
        const rawText = event.target?.result as string;
        const parsed = JSON.parse(rawText);

        if (parsed._vaultType === 'khata_modular_folder_v2' && Array.isArray(parsed.files)) {
          const importedCount = importVaultFiles(parsed.files);
          setImportStatus(`✅ Successfully imported ${importedCount} modular vault files!`);
          onRefreshData();
        } else if (parsed.expenses || parsed.budget) {
          // Single JSON legacy migration
          const legacyEntries: FileEntry[] = [
            { path: 'config.json', content: JSON.stringify(parsed.budget || {}) },
          ];
          if (Array.isArray(parsed.friends)) {
            parsed.friends.forEach((f: any) => legacyEntries.push({ path: `friends/f_${f.id}.json`, content: JSON.stringify(f) }));
          }
          if (Array.isArray(parsed.expenses)) {
            parsed.expenses.forEach((ex: any) => legacyEntries.push({ path: `expenses/${ex.date.substring(0, 7)}/exp_${ex.id}.json`, content: JSON.stringify(ex) }));
          }
          if (Array.isArray(parsed.splits)) {
            parsed.splits.forEach((s: any) => legacyEntries.push({ path: `splits/split_${s.id}.json`, content: JSON.stringify(s) }));
          }
          const importedCount = importVaultFiles(legacyEntries);
          setImportStatus(`✅ Converted & imported ${importedCount} files into modular folder!`);
          onRefreshData();
        } else {
          setImportStatus('❌ Unrecognized vault folder format.');
        }
      } catch (err) {
        setImportStatus('❌ Error reading file. Partial or corrupted JSON.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: '640px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
          <FolderSync size={26} color="var(--brand-primary)" />
          <h3 className="handwriting" style={{ fontSize: '1.8rem', color: 'var(--text-primary)' }}>
            📁 Select Local Syncthing Vault Folder
          </h3>
        </div>

        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.25rem', lineHeight: 1.5 }}>
          Select your local <strong>Syncthing synced folder</strong> (e.g. <code>/Documents/KhataVault</code>) directly in the app. Khata will automatically read and manage independent modular JSON files inside it!
        </p>

        {/* Linked Folder Indicator */}
        {activeFolderName && (
          <div
            style={{
              padding: '0.75rem 1rem',
              borderRadius: '10px',
              background: '#F0FDF4',
              border: '1px solid #BBF7D0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '1rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', color: '#166534', fontWeight: 600 }}>
              <FolderCheck size={18} color="#059669" />
              <span>Linked Folder: <strong>{activeFolderName}</strong></span>
            </div>
            <span style={{ fontSize: '0.75rem', background: '#DCFCE7', padding: '0.2rem 0.5rem', borderRadius: '4px', color: '#15803D', fontWeight: 700 }}>
              {vaultFiles.length} files
            </span>
          </div>
        )}

        {/* Primary Folder Selector Button */}
        <div style={{ marginBottom: '1.25rem' }}>
          <button
            className="btn-notebook btn-primary"
            style={{ width: '100%', justifyContent: 'center', padding: '0.85rem', fontSize: '1rem' }}
            onClick={handleSelectFolder}
          >
            <HardDrive size={20} />
            <span>Select Local Vault Folder (Directory Picker)</span>
          </button>
        </div>

        {/* Modular Vault Folder Breakdown */}
        <div
          style={{
            background: '#F8FAFC',
            border: '1px solid var(--card-border)',
            borderRadius: '12px',
            padding: '1rem',
            marginBottom: '1.25rem',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.5rem', fontWeight: 600 }}>
            <span>Active Vault Folder Structure:</span>
            <span className="stamp-badge success">{vaultFiles.length} Independent Files</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <FileCode size={14} color="var(--brand-primary)" />
              <span><code>KhataVault/config.json</code> (Monthly budget allowance)</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <FileCode size={14} color="#2563EB" />
              <span><code>KhataVault/expenses/YYYY-MM/*.json</code> ({vaultData.expenses.length} Expense files)</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <FileCode size={14} color="#059669" />
              <span><code>KhataVault/friends/*.json</code> ({vaultData.friends.length} Friend profile files)</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <FileCode size={14} color="#9333EA" />
              <span><code>KhataVault/splits/*.json</code> ({vaultData.splits.length} Split bill files)</span>
            </div>
          </div>
        </div>

        {/* Import Status Alert */}
        {importStatus && (
          <div
            style={{
              padding: '0.75rem',
              borderRadius: '8px',
              background: importStatus.startsWith('✅') ? '#F0FDF4' : '#FFFBEB',
              color: importStatus.startsWith('✅') ? '#166534' : '#B45309',
              fontSize: '0.82rem',
              fontWeight: 600,
              marginBottom: '1rem',
            }}
          >
            {importStatus}
          </div>
        )}

        {/* Fallback Action Buttons */}
        <div className="grid-2" style={{ gap: '0.75rem', marginBottom: '1.25rem' }}>
          <button
            className="btn-notebook"
            style={{ justifyContent: 'center', padding: '0.65rem', fontSize: '0.85rem' }}
            onClick={handleExportVaultFolder}
          >
            <Download size={16} />
            <span>Export Vault Bundle</span>
          </button>

          <input
            type="file"
            ref={fileInputRef}
            style={{ display: 'none' }}
            accept=".json"
            onChange={handleFileChange}
          />

          <button
            className="btn-notebook"
            style={{ justifyContent: 'center', padding: '0.65rem', fontSize: '0.85rem' }}
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={16} />
            <span>Import Vault File</span>
          </button>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', paddingTop: '0.5rem', borderTop: '1px dashed var(--divider-line)' }}>
          <button
            style={{ background: 'none', border: 'none', color: 'var(--status-danger)', fontSize: '0.78rem', cursor: 'pointer', textDecoration: 'underline' }}
            onClick={() => {
              if (confirm('Reset all modular vault files to sample student entries?')) {
                resetModularVault();
                onRefreshData();
                onClose();
              }
            }}
          >
            Reset to Sample Vault Files
          </button>

          <button className="btn-notebook" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
