import { Icon } from "./Icon";

export function AnnouncementBar() {
  return (
    <div className="announce">
      <div className="container announce__inner">
        <span className="announce__tag">NEW</span>
        <span className="announce__text">
          Launch your own e-commerce store in 30 minutes
          <span className="announce__text--long"> · zero inventory, zero shipping cost, zero commission</span>.
        </span>
        <a href="#" className="announce__link">
          Launch your store <Icon name="arrow-right" size={14} />
        </a>
      </div>
    </div>
  );
}
