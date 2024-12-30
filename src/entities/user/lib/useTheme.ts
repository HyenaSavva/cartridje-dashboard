import { useEffect, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectUserData, setTheme } from '@/entities/user';

const THEME_LINK_ID = 'theme-link';
const THEMES = {
  light: '/themes/lara-light-indigo/theme.css',
  dark: '/themes/lara-dark-indigo/theme.css',
};

const getThemeLink = () => document.getElementById(THEME_LINK_ID) as HTMLLinkElement;

export const useTheme = () => {
  const dispatch = useDispatch();
  const user = useSelector(selectUserData);
  const currentTheme = user.theme || 'light';

  const changeTheme = useCallback(
    (theme: 'light' | 'dark') => {
      if (theme === currentTheme) return;
      const themeLink = getThemeLink();
      if (!themeLink) return;

      themeLink.href = THEMES[theme];
      dispatch(setTheme(theme));
    },
    [currentTheme, dispatch]
  );

  useEffect(() => {
    const themeLink = getThemeLink();
    if (themeLink) themeLink.href = THEMES[currentTheme];
  }, [currentTheme]);

  return [currentTheme, changeTheme] as const;
};
