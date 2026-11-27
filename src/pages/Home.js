import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Image from '../images/tangosweden.png';
import { serverFetchData } from '../services/serverFetch';
import { CroppedImage } from '../components/CroppedImage';
import './Home.css';

const Home = () => {
    const [cities, setCities] = useState([]);
    const [regions, setRegions] = useState([]);
    const [cityRegionCountry, setCityRegionCountry] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const url = '/getCalendarNames';
        serverFetchData(url, (reply) => {
            if (reply) {
                setCityRegionCountry(reply.cityRegionCountry || []);
                setCities(reply.cities || []);
                setRegions(reply.regions || []);
            }
            setIsLoading(false);
        });
    }, []);

    // Returnerar ett normaliserat klassnamn för regionen (t.ex. "skane", "danmark")
    const getRegionClass = (region) => {
        if (!region) return 'sverige';
        const normalized = region.toLowerCase().replace('å', 'a').replace('ä', 'a').replace('ö', 'o');
        const validRegions = ['skane', 'danmark', 'norge', 'finland', 'norr', 'sverige'];
        return validRegions.includes(normalized) ? normalized : 'sverige';
    };

    const cityToRegion = (city) => {
        const foundRec = cityRegionCountry.find((it) => it.city === city);
        return foundRec ? foundRec.region : 'sverige';
    };

    const handleClickRegion = (region) => {
        const lower = region.toLowerCase();
        if (lower === 'danmark') {
            navigate('/denmark');
        } else {
            navigate('/calendar/' + lower);
        }
    };

    const handleClickCity = (city) => {
        if (city.toLowerCase() === 'göteborgs_tangokalender') {
            navigate('/got');
        } else {
            navigate('/calendar/' + city);
        }
    };

    return (
        <main className="tango-home">
            <div className="tango-container">
                {/* Hero-sektion med logotyp/bild */}
                <header className="tango-hero">
                    <div 
                        className="tango-image-wrapper soft-border" 
                        // onClick={() => handleClickRegion('skåne')}
                        // role="button"
                        tabIndex={0}
                        title="Gå till Skånes kalender"
                    >
                        <CroppedImage src={Image} className=""  />
                    </div>
                    <h1 className="tango-title">Tango Sweden</h1>
                    <p className="tango-subtitle">Hitta milongas, praktikor och tangoevenemang i Norden</p>
                </header>

                {isLoading ? (
                    <div className="tango-loader">Laddar kalendrar...</div>
                ) : (
                    <>
                        {/* Regioner & Länder */}
                        <section className="tango-section">
                            <h2 className="tango-section-title">Regioner & Länder</h2>
                            <div className="tango-grid-regions">
                                {regions.map((region, idx) => (
                                    <button
                                        key={idx}
                                        type="button"
                                        className={`tango-btn tango-btn-region region-${getRegionClass(region)}`}
                                        onClick={() => handleClickRegion(region)}
                                    >
                                        {region}
                                    </button>
                                ))}
                            </div>
                        </section>

                        {/* Städer */}
                        <section className="tango-section">
                            <h2 className="tango-section-title">Städer & Lokala kalendrar</h2>
                            <div className="tango-grid-cities">
                                {cities.map((city, index) => {
                                    const regionClass = getRegionClass(cityToRegion(city));
                                    const displayName =
                                        city.toLowerCase() === 'göteborgs_tangokalender'
                                            ? 'Göteborgs tangokalender'
                                            : city.charAt(0).toUpperCase() + city.slice(1).toLowerCase();


                                    return (
                                        <button
                                            key={index}
                                            type="button"
                                            className={`tango-btn tango-btn-city region-${regionClass}`}
                                            onClick={() => handleClickCity(city)}
                                        >
                                            {displayName}
                                        </button>
                                    );
                                })}
                            </div>
                        </section>
                    </>
                )}
            </div>
        </main>
    );
};

export default Home;
