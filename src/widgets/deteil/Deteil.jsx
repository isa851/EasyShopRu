import "./deteil.scss";
import img1 from "../../shared/unsplash__XeQ8XEWb4Q(1).png";
import img2 from "../../shared/unsplash_Xn5FbEM9564.png";
import img3 from "../../shared/unsplash_hIbCtd-gjqM.png";

const Deteil = () => {
  const sections = [
    {
      title: "Гарантия и защита покупателя",
      text: "В EasyShop мы ценим доверие наших клиентов и стремимся обеспечить максимальную прозрачность и безопасность покупок. Каждое ваше приобретение защищено нашей политикой качества и возвратов.",
      img: img1,
    },
    {
      title: "1. Проверка и получение товара",
      text: "Мы рекомендуем проверять товар сразу при получении. Если вы заметили повреждения упаковки, несоответствие модели, цвета или других характеристик, сообщите об этом курьеру или в службу поддержки. Покупатель имеет право отказаться от приёма товара, если он не соответствует заявленным характеристикам. Для подтверждения проблемы приложите фотографии и краткое описание ситуации — это поможет нам быстрее решить вопрос.",
      img: img2,
    },
    {
      title: "2. Возврат денежных средств",
      text: "После получения и проверки возвращённого товара мы оформим возврат средств тем же способом, которым была произведена оплата. Обычно процесс занимает от 3 до 7 рабочих дней, в зависимости от банка или платёжной системы. Если возврат оформляется из-за нашей ошибки, мы полностью компенсируем стоимость доставки.",
      img: img3,
    },
  ];

  return (
    <section className="guarantee">
      <div className="guarantee__container">
        <h2 className="guarantee__title">Раздел: Гарантия</h2>

        {sections.map((item, index) => (
          <div key={index} className="guarantee__item">
            <div className="guarantee__content">
              <h3 className="guarantee__subtitle">{item.title}</h3>
              <p className="guarantee__text">{item.text}</p>
            </div>
            <div className="guarantee__image-wrapper">
              <img
                className="guarantee__image"
                src={item.img}
                alt={item.title}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Deteil;