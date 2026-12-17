import type { MouseEvent, ReactNode } from 'react';
import './GlassButton.css';

interface GlassButtonProps {
  href?: string;
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  target?: string;
  rel?: string;
  children: ReactNode;
  className?: string;
  id?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  asButton?: boolean;
  size?: 'sm' | 'md';
}

export function GlassButton({
  href,
  onClick,
  target,
  rel,
  children,
  className = '',
  id,
  type = 'button',
  disabled = false,
  asButton = false,
  size = 'md',
}: GlassButtonProps) {
  const classes = `liquid-glass-button liquid-glass-button--${size} ${className}`;
  const content = <span className="liquid-glass-button__content">{children}</span>;

  if (asButton || !href) {
    return (
      <button id={id} type={type} onClick={onClick} disabled={disabled} className={classes}>
        {content}
      </button>
    );
  }

  return (
    <a id={id} href={href} target={target} rel={rel} onClick={onClick} className={classes}>
      {content}
    </a>
  );
}
