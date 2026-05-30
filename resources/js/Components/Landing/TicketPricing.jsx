import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from '@inertiajs/react';

export default function TicketPricing() {
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);

    // Mengambil data dari API saat komponen pertama kali dimuat
    useEffect(() => {
        axios.get('/api/tickets')
            .then((response) => {
                if (response.data.success) {
                    setTickets(response.data.data);
                }
                setLoading(false);
            })
            .catch((error) => {
                console.error("Gagal mengambil data tiket:", error);
                setLoading(false);
            });
    }, []);

    // Fungsi utilitas untuk memformat angka menjadi format Rupiah
    const formatRupiah = (number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(number);
    };

    // Fungsi untuk menentukan gaya visual berdasarkan status tiket
    const getStatusStyle = (status) => {
        switch(status) {
            case 'Available': return 'bg-green-100 text-green-800';
            case 'Sold Out': return 'bg-red-100 text-red-800';
            case 'Coming Soon': return 'bg-yellow-100 text-yellow-800';
            default: return 'bg-gray-200 text-gray-600';
        }
    };

    return (
        <section id="ticket-section" className="bg-gray-100 py-20 px-6">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-gray-800">Pilih Tiket Anda</h2>
                    <p className="text-gray-600 mt-2">Amankan kursi Anda sekarang sebelum kehabisan.</p>
                </div>

                {loading ? (
                    // Tampilan Loading Spinner
                    <div className="flex justify-center items-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                    </div>
                ) : tickets.length === 0 ? (
                    // Tampilan jika database tiket masih kosong
                    <div className="text-center py-12 text-gray-500 bg-white rounded-xl shadow-sm">
                        Belum ada tiket yang tersedia untuk saat ini.
                    </div>
                ) : (
                    // Looping data tiket dari database
                    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {tickets.map((ticket) => (
                            <div key={ticket.id} className={`bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100 transition ${ticket.status !== 'Available' ? 'opacity-75' : 'hover:shadow-xl'}`}>
                                <div className="p-8">
                                    <div className="flex justify-between items-center mb-4">
                                        <h3 className="text-2xl font-bold text-gray-900">{ticket.name}</h3>
                                        <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide ${getStatusStyle(ticket.status)}`}>
                                            {ticket.status}
                                        </span>
                                    </div>
                                    <p className="text-4xl font-extrabold text-blue-600">
                                        {formatRupiah(ticket.price)}
                                    </p>
                                    
                                    {/* Merender deskripsi dan benefit */}
                                    <p className="mt-4 text-sm text-gray-500">{ticket.description}</p>
                                    
                                    {ticket.benefits && (
                                        <ul className="mt-6 space-y-3 text-gray-600">
                                            {/* Memecah string benefits yang dipisah koma menjadi list */}
                                            {ticket.benefits.split(',').map((benefit, index) => (
                                                <li key={index} className="flex items-start">
                                                    <span className="text-green-500 mr-2">✓</span> {benefit.trim()}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                                <div className="p-6 bg-gray-50 border-t border-gray-100">
                                    {ticket.status === 'Available' ? (
                                        // Jika tiket tersedia, tombol akan mengarah ke form registrasi
                                        <Link 
                                            href={route('login')} // Nanti kita ubah agar menyimpan tiket dan lanjut ke form registrasi
                                            className="w-full block text-center bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition"
                                        >
                                            Pilih Tiket
                                        </Link>
                                    ) : (
                                        // Jika tiket habis/belum rilis, tombol mati
                                        <button disabled className="w-full bg-gray-300 text-gray-500 font-bold py-3 rounded-lg cursor-not-allowed">
                                            {ticket.status === 'Sold Out' ? 'Tiket Habis' : 'Belum Tersedia'}
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}