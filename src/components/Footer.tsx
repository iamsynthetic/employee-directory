const Footer = () => {
  return (
    <footer className="w-full text-sm">
      <div className="mx-auto px-4 pt-0 pb-6 flex flex-col md:flex-row justify-between items-center gap-3">
        <div>EMPLOYEE DIRECTORY</div>
        <div className="text-xs">
          &copy; {new Date().getFullYear()} MyApp. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
