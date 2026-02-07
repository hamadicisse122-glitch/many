import { useState, useEffect } from "react";

export function useBusinessHours() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const checkIfOpen = () => {
      const now = new Date();
      const day = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
      const hours = now.getHours();
      const minutes = now.getMinutes();
      const currentTime = hours * 60 + minutes;

      // Open Monday (1) to Saturday (6), 08:00 to 00:00
      // Sunday (0) is closed
      const openTime = 8 * 60; // 08:00
      const closeTime = 24 * 60; // 00:00 (midnight)

      const isWorkDay = day >= 1 && day <= 6;
      const isWithinHours = currentTime >= openTime && currentTime < closeTime;

      setIsOpen(isWorkDay && isWithinHours);
    };

    checkIfOpen();
    const interval = setInterval(checkIfOpen, 60000); // Check every minute

    return () => clearInterval(interval);
  }, []);

  return { isOpen };
}
