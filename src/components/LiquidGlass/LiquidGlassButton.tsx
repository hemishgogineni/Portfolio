import { useRef, type ButtonHTMLAttributes, type AnchorHTMLAttributes, type ReactNode } from 'react';
import { useGlassPointer } from './useGlassPointer';

interface SharedGlassButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  magnetic?: boolean;
  cursorLabel?: string;
  className?: string;
}

type AsButtonProps = SharedGlassButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type AsAnchorProps = SharedGlassButtonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type LiquidGlassButtonProps = AsButtonProps | AsAnchorProps;

export function LiquidGlassButton(props: LiquidGlassButtonProps) {
  const {
    children,
    variant = 'ghost',
    size = 'md',
    magnetic = true,
    cursorLabel,
    className = '',
    ...rest
  } = props;

  const btnRef = useRef<HTMLElement>(null);
  const pointer = useGlassPointer(btnRef, magnetic);
  const classes = `lg-surface lg-btn lg-btn--${variant} lg-btn--${size} ${className}`.trim();

  const sharedMotionStyle = {
    transition:
      'transform 0.42s cubic-bezier(0.22, 1, 0.36, 1), background 0.3s ease, box-shadow 0.35s ease',
  };

  if ('href' in props && props.href !== undefined) {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a
        ref={btnRef as React.RefObject<HTMLAnchorElement>}
        className={classes}
        style={{ ...sharedMotionStyle, ...anchorProps.style }}
        data-cursor-magnetic={magnetic ? 'true' : undefined}
        data-cursor-label={cursorLabel}
        onPointerMove={(e) => {
          pointer.onPointerMove(e);
          anchorProps.onPointerMove?.(e);
        }}
        onPointerLeave={(e) => {
          pointer.onPointerLeave();
          anchorProps.onPointerLeave?.(e);
        }}
        {...anchorProps}
      >
        <span className="lg-surface__content" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem' }}>
          {children}
        </span>
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      ref={btnRef as React.RefObject<HTMLButtonElement>}
      type={buttonProps.type ?? 'button'}
      className={classes}
      style={{ ...sharedMotionStyle, ...buttonProps.style }}
      data-cursor-magnetic={magnetic ? 'true' : undefined}
      data-cursor-label={cursorLabel}
      onPointerMove={(e) => {
        pointer.onPointerMove(e);
        buttonProps.onPointerMove?.(e);
      }}
      onPointerLeave={(e) => {
        pointer.onPointerLeave();
        buttonProps.onPointerLeave?.(e);
      }}
      {...buttonProps}
    >
      <span className="lg-surface__content" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem' }}>
        {children}
      </span>
    </button>
  );
}
