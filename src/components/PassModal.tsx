import { FormEvent, useEffect, useRef, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import {
  ClaimedPassRecord,
  GYM_INFO,
  PASS_OPTIONS,
  PassOption,
} from '../data/gymData';

const STORAGE_KEY = 'twisted_steel_claimed_pass';

const VISIT_WINDOWS = [
  'Morning (9 AM – 12 PM)',
  'Afternoon (12 PM – 4 PM)',
  'Evening (4 PM – 7 PM)',
  'Any staffed hour',
] as const;

interface PassModalProps {
  isOpen: boolean;
  selection: PassOption;
  onChangeSelection: (selection: PassOption) => void;
  onClose: () => void;
}

function isValidContact(raw: string): boolean {
  const value = raw.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const digitsOnly = value.replace(/\D/g, '');
  return emailPattern.test(value) || digitsOnly.length >= 7;
}

function readSavedPass(): ClaimedPassRecord | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ClaimedPassRecord;
    if (parsed && typeof parsed.confirmationCode === 'string' && typeof parsed.fullName === 'string') {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function PassModal({
  isOpen,
  selection,
  onChangeSelection,
  onClose,
}: PassModalProps) {
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [preferredTime, setPreferredTime] = useState<string>(VISIT_WINDOWS[3]);
  const [errors, setErrors] = useState<{ name?: string; contact?: string }>({});
  const [submittedRecord, setSubmittedRecord] = useState<ClaimedPassRecord | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const existing = readSavedPass();
    if (existing && existing.passOption === selection) {
      setSubmittedRecord(existing);
    } else {
      setSubmittedRecord(null);
      setErrors({});
    }

    const focusTimer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 60);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, selection, onClose]);

  if (!isOpen) return null;

  const activePassMeta = PASS_OPTIONS.find((opt) => opt.id === selection) ?? PASS_OPTIONS[0];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: { name?: string; contact?: string } = {};

    if (fullName.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!isValidContact(contact)) {
      nextErrors.contact = 'Enter a valid email address or 7+ digit phone number.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const codeNum = 1000 + Math.floor(Math.random() * 9000);
    const record: ClaimedPassRecord = {
      passOption: selection,
      fullName: fullName.trim(),
      contact: contact.trim(),
      preferredTime,
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      confirmationCode: `TSB-${codeNum}`,
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage quota issues in restricted environments
    }

    setErrors({});
    setSubmittedRecord(record);
  };

  const handleClaimAnother = () => {
    setSubmittedRecord(null);
    setFullName('');
    setContact('');
    setErrors({});
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 bg-scrim/80 backdrop-blur-[2px] flex items-center justify-center p-gutter-md animate-backdrop-enter"
    >
      <div className="w-full max-w-md max-h-[92vh] overflow-y-auto rounded-md bg-surface-container border border-secondary p-gutter-lg flex flex-col gap-gutter-md animate-surface-enter">
        {/* Header */}
        <div className="flex items-start justify-between gap-gutter-md">
          <div className="min-w-0">
            <span className="font-mono text-label-sm text-secondary uppercase tracking-wider">
              {GYM_INFO.name}
            </span>
            <h3
              id="modal-title"
              className="font-headline text-headline-md text-on-surface uppercase leading-tight mt-0.5"
            >
              Claim: {selection}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-sm bg-surface-container-high border border-outline-variant text-on-surface flex items-center justify-center shrink-0 hover:border-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary transition-colors duration-state-change cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {!submittedRecord ? (
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-md">
            {/* Pass Option Selector */}
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="pass-select"
                className="font-mono text-label-sm text-on-surface-variant uppercase"
              >
                Selected Pass
              </label>
              <select
                id="pass-select"
                value={selection}
                onChange={(event) => onChangeSelection(event.target.value as PassOption)}
                className="rounded-sm bg-surface-container-lowest border border-outline-variant text-on-surface px-3 py-2.5 text-body-md focus:border-secondary focus:outline-none focus-visible:ring-1 focus-visible:ring-secondary"
              >
                {PASS_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label} ({opt.priceNote})
                  </option>
                ))}
              </select>
              <p className="font-body text-[13px] leading-5 text-on-surface-variant">
                {activePassMeta.summary}
              </p>
            </div>

            {/* Full Name */}
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="pass-name"
                className="font-mono text-label-sm text-on-surface-variant uppercase"
              >
                Full Name
              </label>
              <input
                ref={nameInputRef}
                id="pass-name"
                type="text"
                autoComplete="name"
                value={fullName}
                onChange={(event) => {
                  setFullName(event.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                placeholder="Alex Rivera"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'pass-name-error' : undefined}
                className={`rounded-sm bg-surface-container-lowest border text-on-surface placeholder:text-outline px-3 py-2.5 text-body-md focus:outline-none ${
                  errors.name
                    ? 'border-primary-container focus:border-primary'
                    : 'border-outline-variant focus:border-secondary'
                }`}
              />
              {errors.name && (
                <p id="pass-name-error" className="font-body text-[13px] text-primary">
                  {errors.name}
                </p>
              )}
            </div>

            {/* Email or Phone */}
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="pass-contact"
                className="font-mono text-label-sm text-on-surface-variant uppercase"
              >
                Email or Phone
              </label>
              <input
                id="pass-contact"
                type="text"
                autoComplete="tel"
                value={contact}
                onChange={(event) => {
                  setContact(event.target.value);
                  if (errors.contact) setErrors((prev) => ({ ...prev, contact: undefined }));
                }}
                placeholder={GYM_INFO.phonePlaceholder}
                aria-invalid={Boolean(errors.contact)}
                aria-describedby={errors.contact ? 'pass-contact-error' : undefined}
                className={`rounded-sm bg-surface-container-lowest border text-on-surface placeholder:text-outline px-3 py-2.5 text-body-md focus:outline-none ${
                  errors.contact
                    ? 'border-primary-container focus:border-primary'
                    : 'border-outline-variant focus:border-secondary'
                }`}
              />
              {errors.contact && (
                <p id="pass-contact-error" className="font-body text-[13px] text-primary">
                  {errors.contact}
                </p>
              )}
            </div>

            {/* Preferred Check-In Window */}
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="pass-window"
                className="font-mono text-label-sm text-on-surface-variant uppercase"
              >
                Preferred Check-In Time
              </label>
              <select
                id="pass-window"
                value={preferredTime}
                onChange={(event) => setPreferredTime(event.target.value)}
                className="rounded-sm bg-surface-container-lowest border border-outline-variant text-on-surface px-3 py-2.5 text-body-md focus:border-secondary focus:outline-none focus-visible:ring-1 focus-visible:ring-secondary"
              >
                {VISIT_WINDOWS.map((windowLabel) => (
                  <option key={windowLabel} value={windowLabel}>
                    {windowLabel}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center min-h-[48px] px-gutter-lg py-3 rounded-sm bg-primary-container text-on-primary-container font-label text-label-lg uppercase tracking-wider hover:bg-error-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary active:scale-[0.98] transition-all duration-state-change cursor-pointer mt-1"
            >
              Confirm Pass at {GYM_INFO.shortAddress}
            </button>

            <p className="font-mono text-[11px] text-outline text-center">
              Staffed Mon–Sat 9 AM – 7 PM • No credit card required to hold pass
            </p>
          </form>
        ) : (
          <div className="flex flex-col gap-gutter-md">
            <div className="p-gutter-md rounded-sm bg-surface-container-high border border-secondary flex flex-col gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm text-secondary">
                <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                <p className="font-title text-title-md">You&apos;re on the list.</p>
              </div>
              <p className="font-body text-body-md text-on-surface-variant">
                Check in at the front desk at {GYM_INFO.address.replace(', Kyle, TX 78640', '')}{' '}
                anytime during staffed hours to activate your pass.
              </p>

              <dl className="pt-gutter-sm border-t border-outline-variant grid grid-cols-2 gap-y-2 gap-x-4 text-[13px]">
                <div>
                  <dt className="font-mono text-[11px] text-outline uppercase">Confirmation</dt>
                  <dd className="font-mono text-secondary font-bold tabular-nums">
                    {submittedRecord.confirmationCode}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] text-outline uppercase">Saved On</dt>
                  <dd className="font-mono text-on-surface tabular-nums">
                    {submittedRecord.submittedAt}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] text-outline uppercase">Name</dt>
                  <dd className="font-body text-on-surface">{submittedRecord.fullName}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] text-outline uppercase">Check-In</dt>
                  <dd className="font-body text-on-surface">{submittedRecord.preferredTime}</dd>
                </div>
              </dl>
            </div>

            <div className="flex items-center gap-gutter-sm">
              <button
                type="button"
                onClick={handleClaimAnother}
                className="flex-1 inline-flex items-center justify-center min-h-[44px] px-gutter-md py-2.5 rounded-sm bg-surface-container-high border border-outline-variant text-on-surface font-label text-label-lg uppercase tracking-wider hover:border-secondary hover:text-secondary transition-colors duration-state-change cursor-pointer"
              >
                New Request
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 inline-flex items-center justify-center min-h-[44px] px-gutter-md py-2.5 rounded-sm bg-primary-container text-on-primary-container font-label text-label-lg uppercase tracking-wider hover:bg-error-container transition-colors duration-state-change cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
