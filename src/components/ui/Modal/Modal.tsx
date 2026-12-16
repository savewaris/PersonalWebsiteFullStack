'use client';

import React, { useEffect, useCallback, useId, useRef, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes } from 'react-icons/fa';
import { MODAL_CONFIG, type ModalSize } from '@/config/modal.config';
import styles from './Modal.module.css';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  icon?: React.ReactNode;
  size?: ModalSize;
  headerActions?: React.ReactNode;
  closeOnClickOutside?: boolean;
  showCloseButton?: boolean;
  showHeader?: boolean;
  className?: string;
  bodyClassName?: string;
  contentStyle?: React.CSSProperties;
  bodyStyle?: React.CSSProperties;
  children: React.ReactNode;
  ariaLabel?: string;
}

export function Modal({
  isOpen,
  onClose,
  title,
  subtitle,
  icon,
  size = 'md',
  headerActions,
  closeOnClickOutside = true,
  showCloseButton = true,
  showHeader = true,
  className = '',
  bodyClassName = '',
  contentStyle,
  bodyStyle,
  children,
  ariaLabel,
}: ModalProps) {
  const sizeConfig = MODAL_CONFIG.sizes[size] || MODAL_CONFIG.sizes.md;
  const theme = MODAL_CONFIG.theme;
  const physics = MODAL_CONFIG.physics;

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    },
    [onClose]
  );

  const titleId = useId();
  const contentRef = useRef<HTMLDivElement>(null);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    const prevFocus = document.activeElement as HTMLElement | null;
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    contentRef.current?.focus();
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus?.();
    };
  }, [isOpen, handleKeyDown]);

  // Portal to <body> so ancestors with overflow/backdrop-filter/transform cannot clip the overlay.
  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className={styles.overlay}
          style={{
            backdropFilter: `blur(${theme.backdropBlur})`,
            WebkitBackdropFilter: `blur(${theme.backdropBlur})`,
            backgroundColor: theme.backdropBg,
          }}
          initial={physics.overlay.initial}
          animate={physics.overlay.animate}
          exit={physics.overlay.exit}
          transition={physics.overlay.transition}
          onClick={closeOnClickOutside ? onClose : undefined}
        >
          <motion.div
            ref={contentRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby={title ? titleId : undefined}
            aria-label={title ? undefined : ariaLabel || 'Modal Dialog'}
            className={`${styles.content} ${className}`}
            style={{
              maxWidth: sizeConfig.maxWidth,
              maxHeight: sizeConfig.maxHeight,
              minHeight: sizeConfig.minHeight,
              borderRadius: sizeConfig.borderRadius,
              backgroundColor: theme.contentBg,
              border: `1px solid ${theme.borderColor}`,
              boxShadow: theme.boxShadow,
              ...contentStyle,
            }}
            initial={physics.content.initial}
            animate={physics.content.animate}
            exit={physics.content.exit}
            transition={physics.content.transition}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            {showHeader && (title || showCloseButton || headerActions) && (
              <div
                className={styles.header}
                style={{ borderBottomColor: theme.headerBorderColor }}
              >
                <div className={styles.titleArea}>
                  {icon && <div className={styles.iconBox}>{icon}</div>}
                  {(title || subtitle) && (
                    <div className={styles.titleTextGroup}>
                      {title && <h2 id={titleId} className={styles.title}>{title}</h2>}
                      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
                    </div>
                  )}
                </div>

                <div className={styles.headerControls}>
                  {headerActions}
                  {showCloseButton && (
                    <button
                      type="button"
                      className={styles.closeButton}
                      onClick={onClose}
                      aria-label="Close modal"
                    >
                      <FaTimes />
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Body */}
            <div
              className={`${styles.body} ${bodyClassName}`}
              style={{ padding: sizeConfig.padding, ...bodyStyle }}
            >
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

export default Modal;
