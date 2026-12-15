const Footer = ({ isDarkTheme }: { isDarkTheme: boolean }) => {
  return (
    <footer className="w-full flex justify-center px-2 py-6 bg-white dark:bg-dark-theme">
      <a
        href="https://stats.uptimerobot.com/uZhcMN6lvO?utm_source=status_badge&utm_medium=referral"
        target="_blank"
        rel="noopener"
      >
        <img
          src={`https://badge.uptimerobot.com/psp/4643b004b8e773e53145356df50d1767.svg?style=logo&theme=${
            isDarkTheme ? "dark" : "light"
          }`}
          alt="Ehmi - Uptime Bot"
        />
      </a>
    </footer>
  );
};

export default Footer;
