const Logo = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`flex items-center gap-0 ${className}`}>
      <span className="text-primary font-bold text-2xl">Glo</span>
      <span className="text-secondary font-bold text-2xl">Bah</span>
    </div>
  );
};

export default Logo;
