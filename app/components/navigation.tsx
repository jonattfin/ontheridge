import { Brand } from "./brand";
import { ThemeToggle } from "./theme-toggle";

export function Navigation() {
  return (
    <nav className="nav" aria-label="Main navigation">
      <Brand />
      <div className="nav-actions">
        <div className="nav-links">
          <a className="active" href="#muchii">Ridges</a>
          <a href="#despre">About the project</a>
        </div>
        <ThemeToggle />
      </div>
    </nav>
  );
}
