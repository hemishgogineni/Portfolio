import { useRef, type ButtonHTMLAttributes, type AnchorHTMLAttributes, type ReactNode } from 'react';
import { useGlassPointer } from './useGlassPointer';

interface SharedIconProps {
  children: ReactNode;
  size?: 'sm' | 'md';
  magnetic?: boolean;
  cursorLabel?: string;
  className?: string;
  label: string;
}

type IconButtonProps = SharedIconProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type IconAnchorProps = SharedIconProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type LiquidGlassIconButtonProps = IconButtonProps | IconAnchorProps;

export function LiquidGlassIconButton(props: LiquidGlassIconButtonProps) {
  const {
    children,
    size = 'md',
    magnetic = true,
    cursorLabel,
    className = '',
    label,
    ...rest
  } = props;

  const ref = useRef<HTMLElement>(null);
  const pointer = useGlassPointer(ref, magnetic);
  const classes = `lg-surface lg-btn--icon ${size === 'sm' ? 'lg-btn--icon-sm' : ''} ${className}`.trim();

  const style = {
    transition:
      'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), background 0.3s ease, box-shadow 0.3s ease',
  };

  if ('href' in props && props.href !== undefined) {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        aria-label={label}
        className={classes}
        style={{ ...style, ...anchorProps.style }}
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
        <span className="lg-surface__content" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
          {children}
        </span>
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={buttonProps.type ?? 'button'}
      aria-label={label}
      className={classes}
      style={{ ...style, ...buttonProps.style }}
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
      <span className="lg-surface__content" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
        {children}
      </span>
    </button>
  );
}
