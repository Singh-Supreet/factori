interface LogoProps {
  inverse?: boolean;
}

export function Logo({ inverse = false }: LogoProps) {
  return (
    <a href="#" className={`logo${inverse ? " logo--inverse" : ""}`} aria-label="factori.com home">
      fact<span className="logo__o">o</span>ri<span className="logo__dom">.com</span>
    </a>
  );
}
