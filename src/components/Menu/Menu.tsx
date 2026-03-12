import { Link } from "react-router-dom";
import "./Menu.scss"
import { menu } from "../../data";

const Menu = () => {
  return (
    <div className="menu">
        {menu.map(item => (
            <div className="item" key={item.id}>
                <div className="title">{item.title.toUpperCase()}</div>
                {item.listItems.map(listItem => (
                    <Link to={listItem.url} className="listItem" key={listItem.id}>
                        <img src={listItem.icon} alt="" />
                        <span className="listItemTitle">{listItem.title}</span>
                    </Link>
                ))}
            </div>
        ))}
    </div>
  );
};

export default Menu;