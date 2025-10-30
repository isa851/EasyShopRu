import { useState } from "react";
import Banner from "./widgets/banner/Banner";
import Statistics from "./widgets/statistics/Statistics";
import Content from "./widgets/content/Content";
import Card from "./widgets/content/card/Card";
import { Link } from "react-router-dom";
import "./burgerMenu.scss";

const cardsData = [
  {
    title: "Гарантия",
    text: "Все покупки на нашей платформе защищены. Мы гарантируем возврат денег в случае брака, утери или несоответствия товара.",
    icon: "fa6-solid_handshake-simple(1).svg",
  },
  {
    title: "Выгода клиенту",
    text: "Кэшбэк до 15%, еженедельные акции и персональные скидки для подписчиков.",
    icon: "fa6-solid_dollar-sign.svg",
  },
  {
    title: "Диспетчерство",
    text: "Наш диспетчер отслеживает статус каждого заказа, чтобы доставка проходила без задержек.",
    icon: "fa6-solid_check-to-slot.svg",
  },
  {
    title: "Курьерская доставка",
    text: "Курьеры доставляют заказы быстро и безопасно. Возможна бесконтактная доставка.",
    icon: "fa6-solid_truck-fast.svg",
  },
  {
    title: "Получение товара",
    text: "Проверьте целостность упаковки и содержимое перед подписанием. В случае несоответствия вы можете сразу оформить возврат.",
    icon: "fa6-solid_box-open.svg",
  },
  {
    title: "Подписка для клиентов",
    text: "Подписка открывает доступ к закрытым скидкам, приоритетной доставке и двойному кэшбэку.",
    icon: "fa6-solid_chart-column.svg",
  },
  {
    title: "Обслуживание клиента",
    text: "Служба поддержки работает 24/7. Мы решаем все вопросы быстро и удобно.",
    icon: "fa6-solid_headset.svg",
  },
  {
    title: "Личный кабинет пользователя",
    text: "В личном кабинете можно отслеживать заказы, бонусы и историю покупок. На этом сайте даётся только информация, без входа в систему.",
    icon: "fa6-solid_user.svg",
  },
  {
    title: "Ответственные за сайт",
    text: "За стабильность работы отвечает команда EasyShop. Техническая поддержка доступна через email и Telegram.",
    icon: "fa6-solid-shield-halved.svg",
  },
  {
    title: "Ответственные за сайт",
    text: "За стабильность работы отвечает команда EasyShop. Техническая поддержка доступна через email и Telegram.",
    icon: "fa6-solid-shield-halved.svg",
  },
];

const HomePage = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  return (
    <div className="homePage">
      <Banner />
      <div className="BurgerMenu">
        <div className="statistics__burger" onClick={toggleMenu}>
          <div className={`burger-line ${menuOpen ? "open" : ""}`}></div>
          <div className={`burger-line ${menuOpen ? "open" : ""}`}></div>
          <div className={`burger-line ${menuOpen ? "open" : ""}`}></div>
        </div>

        <div className={`burger-menu ${menuOpen ? "active" : ""}`}>
          <Content />
          <div className="content__cards">
            {cardsData.map((card, index) => (
              <Link key={index} to="/deteil">
                <Card {...card} />
              </Link>
            ))}
          </div>
        </div>

        <Statistics />
      </div>
    </div>
  );
};

export default HomePage;