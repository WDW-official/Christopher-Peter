'use client';
import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronDown,
  LoaderCircle,
  LockKeyhole,
} from 'lucide-react';
import { donationSchema } from '@/lib/donation';
import { donationPurposes } from '@/lib/site';
import { validPurpose } from '@/lib/support';

const naira = new Intl.NumberFormat('en-NG');
const wholeNaira = /^(?:\d+|\d{1,3}(?:,\d{3})+)$/;

function formatAmount(event: React.ChangeEvent<HTMLInputElement>) {
  const input = event.currentTarget;
  const { value, selectionStart } = input;
  const digits = value.replaceAll(',', '');
  if (!/^\d{1,9}$/.test(digits) || selectionStart === null) return;

  // Only accept pasted separators in groups of three.
  const edit = event.nativeEvent as InputEvent;
  if (edit.inputType === 'insertFromPaste' && !wholeNaira.test(value)) return;
  const formatted = naira.format(Number(digits));
  if (formatted === value) return;

  // Keep the caret beside the same digits when editing in the middle.
  const trailing = value.slice(selectionStart).replaceAll(',', '').length;
  let caret = formatted.length;
  for (let remaining = trailing; remaining && caret > 0;) {
    if (formatted[--caret] !== ',') remaining--;
  }
  if (
    edit.inputType === 'deleteContentBackward' &&
    formatted[caret - 1] === ','
  ) {
    caret--;
  }
  input.value = formatted;
  input.setSelectionRange(caret, caret);
}

function readDonation(form: HTMLFormElement) {
  const fields = Object.fromEntries(new FormData(form));
  const value = String(fields.amount);
  const amount = wholeNaira.test(value)
    ? Number(value.replaceAll(',', ''))
    : NaN;
  return donationSchema.safeParse({ ...fields, amount });
}

type Props = {
  initialPurpose?: string;
  onNavigate?: () => void;
};
export function DonationForm({
  initialPurpose = 'general',
  onNavigate,
}: Props) {
  const [purpose, setPurpose] = useState(validPurpose(initialPurpose));
  const [valid, setValid] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const result = readDonation(event.currentTarget);
    if (!result.success) {
      setValid(false);
      return;
    }
    setError('');
    setBusy(true);
    try {
      const response = await fetch('/api/donations/initialize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(result.data),
      });
      const body = await response.json();
      if (!response.ok)
        throw new Error(body.error || 'Could not start checkout');
      if (typeof body.authorizationUrl !== 'string')
        throw new Error('Could not open Paystack checkout. Please try again.');
      const checkout = new URL(body.authorizationUrl);
      if (checkout.origin !== 'https://checkout.paystack.com')
        throw new Error('Could not open Paystack checkout. Please try again.');
      window.location.assign(checkout.href);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : 'Could not start payment',
      );
      setBusy(false);
    }
  }

  return (
    <form
      onSubmit={submit}
      onChange={(event) => {
        const form = event.currentTarget;
        setValid(form.matches(':valid') && readDonation(form).success);
        setError('');
      }}
      aria-busy={busy}
      className="donation-form space-y-4"
    >
      <div>
        <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-x-2">
          <label htmlFor="donation-amount" className="text-sm font-bold">
            Donation amount
          </label>
          <span id="donation-amount-help" className="text-xs text-slate-600">
            Minimum ₦100
          </span>
        </div>
        <div className="relative">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-2xl font-bold"
          >
            ₦
          </span>
          <input
            id="donation-amount"
            className="field"
            name="amount"
            type="text"
            inputMode="numeric"
            onChange={formatAmount}
            required
            placeholder="0"
            aria-describedby="donation-amount-help donation-currency"
          />
          <span
            id="donation-currency"
            className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-xs font-bold tracking-wider text-slate-500"
          >
            NGN
          </span>
        </div>
      </div>
      <label className="block">
        <span className="field-label">What would you like to support?</span>
        <span className="relative block">
          <select
            className="field appearance-none"
            name="purpose"
            value={purpose}
            onChange={(event) => setPurpose(event.target.value)}
          >
            {donationPurposes.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            size={18}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
          />
        </span>
      </label>
      <fieldset className="grid gap-4 border-t border-slate-200 pt-4 sm:grid-cols-2">
        <legend className="sr-only">Your details</legend>
        <label className="sm:col-span-2">
          <span className="field-label">Full name</span>
          <input
            className="field"
            name="name"
            autoComplete="name"
            required
            minLength={2}
            maxLength={120}
          />
        </label>
        <label>
          <span className="field-label">Email address</span>
          <input
            className="field"
            name="email"
            autoComplete="email"
            type="email"
            required
            maxLength={254}
          />
        </label>
        <label>
          <span className="field-label">
            Phone <span className="font-normal text-slate-500">(optional)</span>
          </span>
          <input
            className="field"
            name="phone"
            autoComplete="tel"
            type="tel"
            maxLength={30}
          />
        </label>
      </fieldset>
      <label className="flex items-start gap-3 text-sm leading-6">
        <input
          required
          name="acceptTerms"
          type="checkbox"
          value="yes"
          className="mt-0.5 size-5 shrink-0 cursor-pointer accent-navy"
        />
        <span>
          I agree to the{' '}
          <Link
            onNavigate={onNavigate}
            className="text-bright underline"
            href="/terms-and-conditions"
          >
            donation terms
          </Link>{' '}
          and{' '}
          <Link
            onNavigate={onNavigate}
            className="text-bright underline"
            href="/privacy-policy"
          >
            privacy policy
          </Link>
          .
        </span>
      </label>
      {error && (
        <p
          className="rounded-lg bg-red-50 p-4 text-sm text-red-700"
          role="alert"
        >
          {error}
        </p>
      )}
      <button
        disabled={busy || !valid}
        type="submit"
        className="btn btn-gold w-full"
      >
        {busy ? (
          <>
            <LoaderCircle
              size={18}
              aria-hidden="true"
              className="motion-safe:animate-spin"
            />{' '}
            Connecting to Paystack…
          </>
        ) : (
          <>
            Pay with Paystack <ArrowRight size={18} aria-hidden="true" />
          </>
        )}
      </button>
      <p className="flex items-center justify-center gap-1.5 text-center text-xs leading-5 text-slate-600">
        {valid ? (
          <>
            <LockKeyhole size={14} aria-hidden="true" /> Secure checkout by
            Paystack
          </>
        ) : (
          'Enter a whole naira amount, your name and a valid email, then accept the terms.'
        )}
      </p>
    </form>
  );
}
