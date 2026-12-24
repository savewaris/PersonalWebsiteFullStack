'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  FaDesktop,
  FaTabletAlt,
  FaMobileAlt,
  FaCopy,
  FaCheck,
  FaExternalLinkAlt,
  FaShieldAlt,
} from 'react-icons/fa';
import type { Project } from '@prisma/client';
import { Modal } from '@/components/ui/Modal';
import { ensureHttps } from '@/lib/url-utils';
import styles from './ProjectLiveDemoModal.module.css';

type DeviceMode = 'desktop' | 'tablet' | 'mobile';

interface ProjectLiveDemoModalProps {
  isOpen: boolean;
  project: Project | null;
  onClose: () => void;
}

export function ProjectLiveDemoModal({ isOpen, project, onClose }: ProjectLiveDemoModalProps) {
  const [deviceMode, setDeviceMode] = useState<DeviceMode>('desktop');
  const [copied, setCopied] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [timedOut, setTimedOut] = useState(false);
  const [frameReady, setFrameReady] = useState(false);
  const [prevProjectId, setPrevProjectId] = useState<string | null>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Reset loading state on every (re)open and fall back if the iframe never fires onLoad (X-Frame-Options/CSP block).
  const [prevOpen, setPrevOpen] = useState(false);
  if (isOpen !== prevOpen) {
    setPrevOpen(isOpen);
    if (isOpen) {
      setIsLoading(true);
      setTimedOut(false);
      setFrameReady(false);
    }
  }

  useEffect(() => {
    if (!isOpen) return;
    // Mount the embedded site after the open spring settles, so its load does not stutter the animation.
    const settle = setTimeout(() => setFrameReady(true), 400);
    const t = setTimeout(() => setTimedOut(true), 12000);
    return () => {
      clearTimeout(settle);
      clearTimeout(t);
    };
  }, [isOpen, prevProjectId]);

  useEffect(() => () => { if (copyTimer.current) clearTimeout(copyTimer.current); }, []);

  // Adjust state during render when project changes
  if (project && project.id !== prevProjectId) {
    setPrevProjectId(project.id);
    setIsLoading(true);
    setCopied(false);
  }

  if (!project) return null;

  const demoUrl = ensureHttps(project.demoUrl) || '';
  const isEmbeddable = project.isEmbeddable ?? true;
  const isExternalOnly = project.demoType === 'external' || !isEmbeddable;

  const handleCopyCredentials = async () => {
    if (!project.demoCredentials) return;
    try {
      await navigator.clipboard.writeText(project.demoCredentials);
      setCopied(true);
      copyTimer.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback
    }
  };

  const getFrameClass = () => {
    switch (deviceMode) {
      case 'mobile':
        return styles.frameMobile;
      case 'tablet':
        return styles.frameTablet;
      default:
        return styles.frameDesktop;
    }
  };

  const headerActions = (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      {/* Device frame switcher */}
      {!isExternalOnly && (
        <div className={styles.deviceSwitcher} role="group" aria-label="Device Viewport Switcher">
          <button
            type="button"
            onClick={() => setDeviceMode('desktop')}
            aria-pressed={deviceMode === 'desktop'}
            className={`${styles.deviceBtn} ${deviceMode === 'desktop' ? styles.deviceBtnActive : ''}`}
            title="Desktop View (100%)"
          >
            <FaDesktop size={13} />
            <span>Desktop</span>
          </button>
          <button
            type="button"
            onClick={() => setDeviceMode('tablet')}
            aria-pressed={deviceMode === 'tablet'}
            className={`${styles.deviceBtn} ${deviceMode === 'tablet' ? styles.deviceBtnActive : ''}`}
            title="Tablet View (768px)"
          >
            <FaTabletAlt size={13} />
            <span>Tablet</span>
          </button>
          <button
            type="button"
            onClick={() => setDeviceMode('mobile')}
            aria-pressed={deviceMode === 'mobile'}
            className={`${styles.deviceBtn} ${deviceMode === 'mobile' ? styles.deviceBtnActive : ''}`}
            title="Mobile View (375px)"
          >
            <FaMobileAlt size={13} />
            <span>Mobile</span>
          </button>
        </div>
      )}

      {/* Copy credentials */}
      {project.demoCredentials && (
        <button
          type="button"
          onClick={handleCopyCredentials}
          className={`${styles.btnAction} ${copied ? styles.btnCopySuccess : ''}`}
          title={`Guest Login: ${project.demoCredentials}`}
        >
          {copied ? <FaCheck size={12} /> : <FaCopy size={12} />}
          <span>{copied ? 'Copied!' : 'Guest Login'}</span>
        </button>
      )}

      {/* External tab */}
      {demoUrl && (
        <a
          href={demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.btnAction}
          title="Open live demo in new window"
        >
          <FaExternalLinkAlt size={12} />
          <span>New Tab</span>
        </a>
      )}
    </div>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={project.title}
      subtitle="Interactive Sandbox Preview • View-Only Mode"
      size="fullscreen"
      headerActions={headerActions}
      bodyStyle={{ padding: 0, display: 'flex', flexDirection: 'column', height: '100%' }}
      ariaLabel={`${project.title} Live Demo Sandbox`}
    >
      <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, height: '100%' }}>
        {/* Device Frame / Sandboxed Iframe */}
        <div className={styles.viewportArea} style={{ flex: 1 }}>
          {isExternalOnly ? (
            <div className={styles.fallbackCard}>
              <FaShieldAlt size={40} color="var(--accent, #5e6ad2)" style={{ marginBottom: 16 }} />
              <h3>External Guest Demo</h3>
              <p>
                This project runs on an isolated external domain with custom security policies and is optimized for direct browser window interaction.
              </p>
              {project.demoCredentials && (
                <p style={{ background: 'rgba(255,255,255,0.05)', padding: '8px 12px', borderRadius: 8 }}>
                  <strong>Guest Login:</strong> <code>{project.demoCredentials}</code>
                </p>
              )}
              <a
                href={demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.btnAction}
                style={{ display: 'inline-flex', marginTop: 12, padding: '10px 24px', fontSize: '0.95rem' }}
              >
                <FaExternalLinkAlt size={14} /> Launch Demo in New Tab
              </a>
            </div>
          ) : (
            <div className={`${styles.deviceBezel} ${getFrameClass()}`}>
              {(deviceMode === 'mobile' || deviceMode === 'tablet') && <div className={styles.cameraNotch} />}
              {isLoading && !timedOut && (
                <div className={styles.loadingOverlay}>
                  <div className={styles.spinner} />
                  <span>Loading View-Only Sandbox...</span>
                </div>
              )}
              {frameReady && (
                <iframe
                  src={demoUrl}
                  title={`${project.title} Interactive Demo`}
                  className={styles.iframe}
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                  onLoad={() => setIsLoading(false)}
                />
              )}
              {timedOut && isLoading && (
                <div className={styles.loadingOverlay}>
                  <span>This site may block embedding.</span>
                  <a href={demoUrl} target="_blank" rel="noopener noreferrer" className={styles.btnAction}>
                    <FaExternalLinkAlt size={12} /> Open in new tab
                  </a>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Disclaimer */}
        <div className={styles.disclaimerBanner}>
          <FaShieldAlt size={12} color="#34d399" />
          <span>
            {project.demoNote ||
              '🔒 View-Only Mode: Live guest session sandboxed. Database mutations and administrative privileges are disabled.'}
          </span>
        </div>
      </div>
    </Modal>
  );
}

export default ProjectLiveDemoModal;
