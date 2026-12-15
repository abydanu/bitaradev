'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import CheckIcon from '@mui/icons-material/Check';

export interface PreferenceOption<T extends string> {
    value: T;
    label: string;
    icon: React.ReactNode;
}

interface PreferenceMenuProps<T extends string> {
    label: string;
    value: T;
    options: PreferenceOption<T>[];
    onChange: (value: T) => void;
    trigger: React.ReactNode;
}

export default function PreferenceMenu<T extends string>({ label, value, options, onChange, trigger }: PreferenceMenuProps<T>) {
    const [open, setOpen] = useState(false);
    const rootRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);
    const menuRef = useRef<HTMLDivElement>(null);
    const menuId = useId();
    const reducedMotion = useReducedMotion();

    const items = () => Array.from(menuRef.current?.querySelectorAll<HTMLButtonElement>('[role="menuitemradio"]') ?? []);

    const close = (restoreFocus = false) => {
        setOpen(false);
        if (restoreFocus) buttonRef.current?.focus();
    };

    useEffect(() => {
        if (!open) return;
        menuRef.current?.querySelector<HTMLButtonElement>('[aria-checked="true"]')?.focus();

        const onPointerDown = (event: PointerEvent) => {
            if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
        };
        document.addEventListener('pointerdown', onPointerDown);
        return () => document.removeEventListener('pointerdown', onPointerDown);
    }, [open]);

    const onKeyDown = (event: React.KeyboardEvent) => {
        if (!open) {
            if (event.key === 'ArrowDown') {
                event.preventDefault();
                setOpen(true);
            }
            return;
        }

        const list = items();
        const index = list.indexOf(document.activeElement as HTMLButtonElement);
        const moveTo = (next: number) => {
            event.preventDefault();
            list[(next + list.length) % list.length]?.focus();
        };

        if (event.key === 'Escape') {
            event.preventDefault();
            close(true);
        } else if (event.key === 'ArrowDown') moveTo(index + 1);
        else if (event.key === 'ArrowUp') moveTo(index - 1);
        else if (event.key === 'Home') moveTo(0);
        else if (event.key === 'End') moveTo(list.length - 1);
        else if (event.key === 'Tab') close();
    };

    return (
        <div ref={rootRef} className="relative" onKeyDown={onKeyDown}>
            <button
                ref={buttonRef}
                type="button"
                aria-label={`${label}: ${options.find((option) => option.value === value)?.label}`}
                aria-haspopup="menu"
                aria-expanded={open}
                aria-controls={open ? menuId : undefined}
                title={label}
                onClick={() => setOpen((current) => !current)}
                className="flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-full border border-line bg-surface/70 px-2 text-xs font-bold text-ink-soft transition-colors hover:border-bitara-primary/60 hover:text-bitara-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bitara-primary"
            >
                {trigger}
            </button>

            <AnimatePresence>
                {open && (
                    <motion.div
                        ref={menuRef}
                        id={menuId}
                        role="menu"
                        aria-label={label}
                        initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.96 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 top-full z-50 mt-3 w-44 origin-top-right rounded-2xl border border-line bg-surface p-1.5 shadow-xl"
                    >
                        {options.map((option) => {
                            const selected = option.value === value;
                            return (
                                <button
                                    key={option.value}
                                    type="button"
                                    role="menuitemradio"
                                    aria-checked={selected}
                                    tabIndex={-1}
                                    onClick={() => {
                                        onChange(option.value);
                                        close(true);
                                    }}
                                    className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-bitara-primary ${selected ? 'bg-bitara-primary/15 text-ink' : 'text-ink-soft hover:bg-surface-muted'}`}
                                >
                                    <span aria-hidden="true" className="flex w-5 justify-center text-bitara-primary">
                                        {option.icon}
                                    </span>
                                    <span className="flex-1">{option.label}</span>
                                    {selected && <CheckIcon sx={{ fontSize: 16 }} aria-hidden="true" />}
                                </button>
                            );
                        })}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
