import { useState } from 'react';
import { Check, Link2, Mail, Share2 } from 'lucide-react';
import { buildCanonicalUrl, buildAbsoluteImageUrl } from './SeoHead';
import { OG_IMAGES } from '../config/ogMeta';
import { trackEvent } from '../lib/analytics';

interface SocialShareBarProps {
  title: string;
  description?: string;
  path: string;
  imageAssetPath?: string;
  label?: string;
  tone?: 'light' | 'dark';
  compact?: boolean;
  onNotify?: (message: string) => void;
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current shrink-0" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current shrink-0" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current shrink-0" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.79 13.99c-.24.67-1.4 1.28-1.92 1.36-.49.07-1.12.1-1.81-.11-.42-.13-.95-.31-1.64-.61-2.88-1.24-4.76-4.14-4.91-4.33-.14-.19-1.17-1.56-1.17-2.97s.74-2.1 1-2.39c.26-.29.57-.36.76-.36h.55c.18 0 .41-.07.64.49.24.57.81 1.97.88 2.12.07.14.12.31.02.5-.09.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.12.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.12.19-.29.38-.24.64-.14.26.09 1.67.79 1.96.93.29.14.48.22.55.34.07.12.07.69-.17 1.36z" />
    </svg>
  );
}

function PinterestIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current shrink-0" aria-hidden="true">
      <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current shrink-0" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export function SocialShareBar({
  title,
  description,
  path,
  imageAssetPath,
  label = 'Share',
  tone = 'light',
  compact = false,
  onNotify,
}: SocialShareBarProps) {
  const [copied, setCopied] = useState(false);

  const shareUrl = buildCanonicalUrl(path);
  const shareImage = buildAbsoluteImageUrl(imageAssetPath || OG_IMAGES.home.assetPath);
  const shareText = description ? `${title} — ${description}` : title;

  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(title);
  const encodedText = encodeURIComponent(shareText);
  const encodedImage = encodeURIComponent(shareImage);

  const links = [
    {
      name: 'WhatsApp',
      href: `https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`,
      icon: <WhatsAppIcon />,
    },
    {
      name: 'Facebook',
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      icon: <FacebookIcon />,
    },
    {
      name: 'X',
      href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
      icon: <XIcon />,
    },
    {
      name: 'Pinterest',
      href: `https://pinterest.com/pin/create/button/?url=${encodedUrl}&media=${encodedImage}&description=${encodedText}`,
      icon: <PinterestIcon />,
    },
    {
      name: 'LinkedIn',
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      icon: <LinkedInIcon />,
    },
    {
      name: 'Email',
      href: `mailto:?subject=${encodedTitle}&body=${encodeURIComponent(`${shareText}\n\n${shareUrl}`)}`,
      icon: <Mail className="w-3.5 h-3.5 shrink-0" />,
      sameTab: true,
    },
  ];

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = shareUrl;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      textarea.remove();
    }
    setCopied(true);
    trackEvent('share', { method: 'copy_link', content_path: path });
    onNotify?.('Link copied to clipboard.');
    window.setTimeout(() => setCopied(false), 2200);
  };

  const canNativeShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const handleNativeShare = async () => {
    try {
      await navigator.share({ title, text: description || title, url: shareUrl });
      trackEvent('share', { method: 'native_share', content_path: path });
    } catch {
      // user cancelled
    }
  };

  const isDark = tone === 'dark';
  const btnClass = isDark
    ? 'inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#FAF7F2] bg-[#FAF7F2]/8 hover:bg-[#D4B26A]/20 hover:text-[#E5C989] border border-[#FAF7F2]/20 hover:border-[#D4B26A]/60 rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B26A]'
    : 'inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#2A2F3D] bg-[#FAF7F2] hover:bg-[#F2ECE1] hover:text-[#161B2E] border border-[#DFD5C3] hover:border-[#B88E3A] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88E3A]';

  return (
    <div
      className={`flex flex-wrap items-center gap-2 ${
        compact ? '' : isDark ? 'pt-4 border-t border-[#FAF7F2]/12' : 'pt-4 border-t border-[#DFD5C3]'
      }`}
      aria-label="Share this page"
    >
      <span
        className={`text-xs font-medium tracking-[0.14em] uppercase mr-1 ${
          isDark ? 'text-[#C9CDD6]' : 'text-[#5E6C7A]'
        }`}
      >
        {label}
      </span>

      {canNativeShare && (
        <button type="button" onClick={handleNativeShare} className={btnClass} aria-label="Share using device menu">
          <Share2 className="w-3.5 h-3.5 shrink-0" />
          <span>Share</span>
        </button>
      )}

      {links.map((item) => (
        <a
          key={item.name}
          href={item.href}
          target={item.sameTab ? undefined : '_blank'}
          rel={item.sameTab ? undefined : 'noopener noreferrer'}
          aria-label={`Share on ${item.name}`}
          onClick={() => trackEvent('share', { method: item.name.toLowerCase(), content_path: path })}
          className={btnClass}
        >
          {item.icon}
          <span className={compact ? 'hidden sm:inline' : ''}>{item.name}</span>
        </a>
      ))}

      <button type="button" onClick={handleCopyLink} className={btnClass} aria-label="Copy link">
        {copied ? <Check className="w-3.5 h-3.5 shrink-0 text-[#B88E3A]" /> : <Link2 className="w-3.5 h-3.5 shrink-0" />}
        <span>{copied ? 'Copied' : 'Copy Link'}</span>
      </button>
    </div>
  );
}
