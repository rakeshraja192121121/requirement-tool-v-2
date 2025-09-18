import { useCallback, useState } from 'react';

function useToggle(
  initialState: boolean = false
): [boolean, () => void, () => void, () => void] {
  const [isOpen, setIsOpen] = useState<boolean>(initialState);

  const show = useCallback(() => setIsOpen(true), []);
  const hide = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen((prevState) => !prevState), []);

  return [isOpen, toggle, show, hide];
}

export { useToggle };
