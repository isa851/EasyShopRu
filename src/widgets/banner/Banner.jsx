import './banner.scss';
import bgImage from '../../shared/Desktop-2(3).png';

const Banner = () => {
    return (
        <div className="banner " style={{ backgroundImage: `url(${bgImage})` }}>
            <div className="container">
                <h1 className="banner__title">
                    Скидка до 40% на запуске! Присоединяйтесь первыми!
                </h1>
                <button className="banner__button">Узнать больше</button>
            </div>
        </div>
    );
}

export default Banner;
