import { useCallback, useEffect, useState } from 'react';

const SESSION_DISMISS_KEY = 'zapp_mobile_protection_dismissed';

function isSmartphoneEnvironment(): boolean {
  if (typeof window === 'undefined') return false;

  const width = window.innerWidth;
  const isNarrowViewport = window.matchMedia('(max-width: 767px)').matches;
  const isCoarseSmallScreen =
    window.matchMedia('(pointer: coarse)').matches && width < 900;
  const isMobileUa =
    /Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    ) && width < 900;

  return isNarrowViewport || isCoarseSmallScreen || isMobileUa;
}

function wasDismissedInSession(): boolean {
  try {
    return window.sessionStorage.getItem(SESSION_DISMISS_KEY) === 'true';
  } catch {
    return false;
  }
}

/**
 * Detects smartphone viewports/touch devices and manages sessionStorage dismissal
 * so mobile visitors see the protection prompt once per session without blocking desktop.
 */
export function useMobileExperienceProtection() {
  const [shouldShow, setShouldShow] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return isSmartphoneEnvironment() && !wasDismissedInSession();
  });

  useEffect(() => {
    const syncDeviceState = () => {
      if (wasDismissedInSession()) {
        setShouldShow(false);
        return;
      }
      setShouldShow(isSmartphoneEnvironment());
    };

    const mql = window.matchMedia('(max-width: 767px)');
    mql.addEventListener('change', syncDeviceState);
    window.addEventListener('resize', syncDeviceState, { passive: true });

    return () => {
      mql.removeEventListener('change', syncDeviceState);
      window.removeEventListener('resize', syncDeviceState);
    };
  }, []);

  const dismissForSession = useCallback(() => {
    try {
      window.sessionStorage.setItem(SESSION_DISMISS_KEY, 'true');
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    setShouldShow(false);
  }, []);

  return {
    showMobileProtection: shouldShow,
    dismissMobileProtection: dismissForSession,
  };
}
