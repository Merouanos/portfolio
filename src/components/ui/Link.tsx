import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { isExternalUrl, isFileUrl } from '../../lib/utils/url';

type NativeAnchorProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  'href' | 'target' | 'rel' | 'download'
>;

export interface AppLinkProps extends NativeAnchorProps {
  to: string;
  children: ReactNode;
  /** Open http(s) and document links in a new tab. Defaults to true for http(s) and PDF paths. */
  newTab?: boolean;
  /** Adds the download attribute. Use a string to suggest the saved filename. */
  download?: boolean | string;
}

/**
 * One link primitive for every kind of destination:
 * internal routes use React Router (keeping back/forward behaviour intact);
 * external, mail and document links render real anchors with safe rel attributes.
 */
export function AppLink({ to, children, newTab, download, ...rest }: AppLinkProps) {
  const external = isExternalUrl(to);
  const file = isFileUrl(to);
  const protocolLink = to.startsWith('mailto:') || to.startsWith('tel:');

  if (external || file || protocolLink) {
    const opensNewTab = newTab ?? (external || (file && download === undefined));
    const wantsDownload = download !== undefined && download !== false;

    return (
      <a
        href={to}
        {...(opensNewTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...(wantsDownload ? { download: download === true ? '' : download } : {})}
        {...rest}
      >
        {children}
        {opensNewTab && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    );
  }

  return (
    <RouterLink to={to} {...rest}>
      {children}
    </RouterLink>
  );
}
