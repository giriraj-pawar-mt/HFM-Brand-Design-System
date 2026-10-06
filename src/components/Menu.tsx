import React from 'react';
import { colors, typography, spacing, sizes } from '../tokens';

export interface MenuItemType {
  id: string;
  label: string;
  icon?: string;
  description?: string;
  metadata?: {
    count?: number;
    status?: string;
    hint?: string;
    time?: number | string;
  };
  shortcutKey?: string;
  disabled?: boolean;
  onSelect: () => void;
}

export interface MenuItemProps extends MenuItemType {
  size?: 'md' | 'lg';
  selected?: boolean;
}

export const MenuItem = React.forwardRef<HTMLButtonElement, MenuItemProps>(
  ({
    id,
    label,
    icon,
    description,
    metadata,
    shortcutKey,
    disabled = false,
    selected = false,
    size = 'lg',
    onSelect,
  }, ref) => {
    const itemHeight = size === 'lg' ? 80 : 60;
    const labelFontSize = size === 'lg' ? typography.fontSize.lg : typography.fontSize.md;
    const descFontSize = size === 'lg' ? typography.fontSize.base : typography.fontSize.sm;

    const itemStyles: React.CSSProperties = {
      width: '100%',
      height: itemHeight,
      padding: spacing.md,
      display: 'flex',
      alignItems: 'center',
      gap: spacing.md,
      backgroundColor: selected ? colors.successLight : colors.backgroundWhite,
      border: `2px solid ${selected ? colors.success : colors.secondaryLight}`,
      borderRadius: 4,
      cursor: disabled ? 'not-allowed' : 'pointer',
      transition: 'all 150ms ease-out',
      opacity: disabled ? 0.5 : 1,
      textAlign: 'left',
    };

    const iconStyles: React.CSSProperties = {
      fontSize: size === 'lg' ? 32 : 24,
      minWidth: size === 'lg' ? 40 : 32,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: selected ? colors.success : colors.textGray,
    };

    const contentStyles: React.CSSProperties = {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      gap: spacing.xs,
    };

    const labelStyles: React.CSSProperties = {
      fontSize: labelFontSize,
      fontWeight: typography.fontWeight.bold,
      color: colors.textDark,
      margin: 0,
      lineHeight: 1.2,
    };

    const descriptionStyles: React.CSSProperties = {
      fontSize: descFontSize,
      color: colors.textGray,
      margin: 0,
      lineHeight: 1.2,
    };

    const metadataStyles: React.CSSProperties = {
      display: 'flex',
      flexDirection: 'column',
      gap: spacing.xs,
      alignItems: 'flex-end',
      minWidth: '80px',
    };

    const metadataItemStyles: React.CSSProperties = {
      fontSize: typography.fontSize.sm,
      color: colors.textGray,
      margin: 0,
      whiteSpace: 'nowrap',
    };

    const shortcutStyles: React.CSSProperties = {
      ...metadataItemStyles,
      fontWeight: typography.fontWeight.bold,
      color: colors.success,
      fontSize: typography.fontSize.base,
    };

    return (
      <button
        ref={ref}
        id={id}
        style={itemStyles}
        disabled={disabled}
        onClick={onSelect}
        aria-pressed={selected}
        aria-label={label}
      >
        {icon && <div style={iconStyles}>{icon}</div>}
        <div style={contentStyles}>
          <h3 style={labelStyles}>
            {label}
            {shortcutKey && (
              <span style={{ fontSize: typography.fontSize.sm, color: colors.textGray, marginLeft: spacing.sm }}>
                ({shortcutKey})
              </span>
            )}
          </h3>
          {description && <p style={descriptionStyles}>{description}</p>}
        </div>
        {metadata && (
          <div style={metadataStyles}>
            {metadata.count !== undefined && (
              <p style={metadataItemStyles}>{metadata.count} items</p>
            )}
            {metadata.time && <p style={metadataItemStyles}>{metadata.time} min</p>}
            {metadata.status && (
              <p style={{ ...metadataItemStyles, color: colors.success }}>
                {metadata.status}
              </p>
            )}
            {metadata.hint && <p style={metadataItemStyles}>{metadata.hint}</p>}
          </div>
        )}
      </button>
    );
  }
);

MenuItem.displayName = 'MenuItem';

export interface MenuProps {
  title?: string;
  subtitle?: string;
  items: MenuItemType[];
  selectedId?: string;
  onSelect?: (itemId: string) => void;
  size?: 'md' | 'lg';
  fullWidth?: boolean;
  maxHeight?: string | number;
}

export const Menu = React.forwardRef<HTMLDivElement, MenuProps>(
  ({
    title,
    subtitle,
    items,
    selectedId,
    onSelect,
    size = 'lg',
    fullWidth = true,
    maxHeight = '500px',
  }, ref) => {
    // Handle keyboard shortcuts
    React.useEffect(() => {
      const handleKeyPress = (e: KeyboardEvent) => {
        // Ignore if user is typing in an input
        if (
          e.target instanceof HTMLInputElement ||
          e.target instanceof HTMLTextAreaElement
        ) {
          return;
        }

        const item = items.find(
          (i) => i.shortcutKey?.toUpperCase() === e.key.toUpperCase()
        );
        if (item && !item.disabled) {
          e.preventDefault();
          onSelect?.(item.id);
          item.onSelect();
        }
      };

      window.addEventListener('keydown', handleKeyPress);
      return () => window.removeEventListener('keydown', handleKeyPress);
    }, [items, onSelect]);

    const containerStyles: React.CSSProperties = {
      display: 'flex',
      flexDirection: 'column',
      gap: spacing.md,
      width: fullWidth ? '100%' : 'auto',
    };

    const headerStyles: React.CSSProperties = {
      display: 'flex',
      flexDirection: 'column',
      gap: spacing.xs,
      marginBottom: spacing.sm,
    };

    const titleStyles: React.CSSProperties = {
      fontSize: typography.fontSize.xl,
      fontWeight: typography.fontWeight.bold,
      color: colors.textDark,
      margin: 0,
    };

    const subtitleStyles: React.CSSProperties = {
      fontSize: typography.fontSize.sm,
      color: colors.textGray,
      margin: 0,
    };

    const listStyles: React.CSSProperties = {
      display: 'flex',
      flexDirection: 'column',
      gap: spacing.md,
      maxHeight: maxHeight,
      overflowY: 'auto',
      paddingRight: spacing.sm,
    };

    const scrollHintStyles: React.CSSProperties = {
      fontSize: typography.fontSize.xs || 10,
      color: colors.textGray,
      textAlign: 'center',
      marginTop: spacing.sm,
      fontStyle: 'italic',
    };

    const hasMore = items.length > 5;

    return (
      <div ref={ref} style={containerStyles}>
        {(title || subtitle) && (
          <div style={headerStyles}>
            {title && <h2 style={titleStyles}>{title}</h2>}
            {subtitle && <p style={subtitleStyles}>{subtitle}</p>}
          </div>
        )}
        <div style={listStyles}>
          {items.map((item) => (
            <MenuItem
              key={item.id}
              {...item}
              size={size}
              selected={selectedId === item.id}
            />
          ))}
        </div>
        {hasMore && <p style={scrollHintStyles}>⬇ Swipe down for more options</p>}
      </div>
    );
  }
);

Menu.displayName = 'Menu';

// Specialized menu for task/category selection
export interface CategoryMenuProps {
  title?: string;
  categories: Array<{
    id: string;
    name: string;
    icon?: string;
    itemCount: number;
    estimatedTime?: number;
    shortcutKey?: string;
  }>;
  onSelect: (categoryId: string) => void;
  selectedId?: string;
  fullWidth?: boolean;
}

export const CategoryMenu = React.forwardRef<HTMLDivElement, CategoryMenuProps>(
  ({ title = 'SELECT TASK TYPE', categories, onSelect, selectedId, fullWidth = true }, ref) => {
    const items: MenuItemType[] = categories.map((cat) => ({
      id: cat.id,
      label: cat.name,
      icon: cat.icon,
      shortcutKey: cat.shortcutKey,
      metadata: {
        count: cat.itemCount,
        time: cat.estimatedTime,
      },
      onSelect: () => onSelect(cat.id),
    }));

    return (
      <Menu
        ref={ref}
        title={title}
        items={items}
        selectedId={selectedId}
        onSelect={onSelect}
        size="lg"
        fullWidth={fullWidth}
      />
    );
  }
);

CategoryMenu.displayName = 'CategoryMenu';

// Specialized menu for status/action selection
export interface ActionMenuProps {
  title?: string;
  actions: Array<{
    id: string;
    label: string;
    icon?: string;
    variant?: 'primary' | 'secondary' | 'destructive';
    description?: string;
    shortcutKey?: string;
  }>;
  onSelect: (actionId: string) => void;
  selectedId?: string;
  fullWidth?: boolean;
}

export const ActionMenu = React.forwardRef<HTMLDivElement, ActionMenuProps>(
  ({ title = 'SELECT ACTION', actions, onSelect, selectedId, fullWidth = true }, ref) => {
    const items: MenuItemType[] = actions.map((action) => ({
      id: action.id,
      label: action.label,
      icon: action.icon,
      description: action.description,
      shortcutKey: action.shortcutKey,
      onSelect: () => onSelect(action.id),
    }));

    return (
      <Menu
        ref={ref}
        title={title}
        items={items}
        selectedId={selectedId}
        onSelect={onSelect}
        size="lg"
        fullWidth={fullWidth}
      />
    );
  }
);

ActionMenu.displayName = 'ActionMenu';
