
import React from 'react';
import mmm from '../assets/slider1.png';
import sss from '../assets/slider2.png';
import sm from '../assets/slider3.png';

const Slide = () => {
    return (
        <div className="container-fluid slider-section p-0">
            <div className="row m-0">
                <div className="col-12 p-0">

                    <div
                        id="carouselExampleAutoplaying"
                        className="carousel slide"
                        data-bs-ride="carousel"
                    >
                        <div className="carousel-inner">

                            <div className="carousel-item active">
                                <img
                                    src={mmm}
                                    className="d-block w-100 slider-image"
                                    alt="Food donation"
                                />
                            </div>

                            <div className="carousel-item">
                                <img
                                    src={sss}
                                    className="d-block w-100 slider-image"
                                    alt="Reduce food waste"
                                />
                            </div>

                            <div className="carousel-item">
                                <img
                                    src={sm}
                                    className="d-block w-100 slider-image"
                                    alt="Save food"
                                />
                            </div>

                        </div>

                        <button
                            className="carousel-control-prev"
                            type="button"
                            data-bs-target="#carouselExampleAutoplaying"
                            data-bs-slide="prev"
                        >
                            <span className="carousel-control-prev-icon" />
                            <span className="visually-hidden">Previous</span>
                        </button>

                        <button
                            className="carousel-control-next"
                            type="button"
                            data-bs-target="#carouselExampleAutoplaying"
                            data-bs-slide="next"
                        >
                            <span className="carousel-control-next-icon" />
                            <span className="visually-hidden">Next</span>
                        </button>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default Slide;
