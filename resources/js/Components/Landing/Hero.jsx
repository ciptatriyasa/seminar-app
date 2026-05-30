import React from 'react';

export default function Hero({ onRegisterClick }) {
    return (
        <section className="bg-blue-900 text-white py-24 px-6 text-center">
            <div className="max-w-4xl mx-auto">
                <span className="bg-blue-800 text-blue-200 py-1 px-3 rounded-full text-sm font-semibold tracking-wide uppercase">
                    Training Eksklusif 2026
                </span>
                <h1 className="mt-6 text-4xl md:text-6xl font-extrabold leading-tight">
                    Tingkatkan Keterampilan Anda ke Level Selanjutnya
                </h1>
                <p className="mt-6 text-lg md:text-xl text-blue-200">
                    Bergabunglah bersama para ahli industri dalam sesi seminar dan pelatihan intensif. Dapatkan wawasan baru, e-certificate, dan relasi profesional.
                </p>
                <button 
                    onClick={onRegisterClick}
                    className="mt-10 bg-white text-blue-900 px-8 py-3.5 rounded-full font-bold text-lg hover:bg-gray-100 shadow-lg transition transform hover:-translate-y-1"
                >
                    Register Now
                </button>
            </div>
        </section>
    );
}