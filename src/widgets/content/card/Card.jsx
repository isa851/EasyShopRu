import one from "../../../shared/fa6-solid_handshake-simple(1).svg";


const Card = () => {
  return (
    <div className="card">
      <h1 className="card_h1">Гарантия</h1>
      <div className="card_content">
        <p className="card_content_p">Все покупки на нашей платформе защищены.Мы гарантируем возврат денег в случае брака, утери или несоответствия товара.</p>
        <img className="card_content_img" src={one} alt="logoCard" />
      </div>
    </div>
  );
};

export default Card;