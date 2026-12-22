import { useEffect, useState } from 'react';

export const parseHash = (hash: string, names: string[]) => {
  const name = hash.replace(/^#\/?/, '');
  return names.includes(name) ? name : '';
};

export const toHref = (name: string) => `#/${name}`;

export const useHashRoute = (names: string[]) => {
  const [route, setRoute] = useState(() =>
    parseHash(window.location.hash, names),
  );

  useEffect(() => {
    const sync = () => {
      const next = parseHash(window.location.hash, names);
      setRoute(next);
      if (
        window.location.hash !== '' &&
        toHref(next) !== window.location.hash
      ) {
        window.history.replaceState(
          null,
          '',
          next === '' ? '#/' : toHref(next),
        );
      }
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, [names]);

  return route;
};
