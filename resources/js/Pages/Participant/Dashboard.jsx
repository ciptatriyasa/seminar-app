import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Dashboard({ auth, myRegistrations, eventDetails }) {
    
    // Fungsi untuk merender warna badge berdasarkan status pembayaran
    const getStatusColor = (status) => {
        switch(status) {
            case 'Pembayaran Dikonfirmasi': return 'bg-green-100 text-green-800';
            case 'Menunggu Konfirmasi Admin': return 'bg-yellow-100 text-yellow-800';
            case 'Menunggu Pembayaran': return 'bg-red-100 text-red-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Dashboard Peserta</h2>}
        >
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">
                    
                    {/* Welcome Banner */}
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        <h3 className="text-lg font-bold text-gray-900">Selamat datang, {auth.user.name}!</h3>
                        <p className="text-gray-600 mt-1">Pantau status pendaftaran dan tiket acara Anda di sini.</p>
                    </div>

                    {/* Mapping Riwayat Pendaftaran */}
                    {myRegistrations.length === 0 ? (
                        <div className="bg-white text-center py-12 shadow-sm sm:rounded-lg text-gray-500">
                            Anda belum mendaftar acara apapun. <Link href="/" className="text-blue-600 underline">Lihat acara tersedia.</Link>
                        </div>
                    ) : (
                        myRegistrations.map((reg) => (
                            <div key={reg.id} className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6 flex flex-col md:flex-row justify-between items-start md:items-center">
                                
                                <div className="mb-4 md:mb-0">
                                    <h4 className="font-bold text-xl text-gray-800">{reg.ticket.name}</h4>
                                    <p className="text-sm text-gray-500">Tanggal Daftar: {new Date(reg.created_at).toLocaleDateString('id-ID')}</p>
                                    
                                    <div className="mt-3 flex items-center space-x-3">
                                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(reg.payment_status)}`}>
                                            {reg.payment_status}
                                        </span>
                                        {reg.ticket_number && (
                                            <span className="px-3 py-1 bg-gray-100 border border-gray-300 rounded-full text-xs font-mono font-bold">
                                                No: {reg.ticket_number}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className="flex flex-col space-y-2 w-full md:w-auto">
                                    {reg.payment_status === 'Menunggu Pembayaran' && (
                                        <Link 
                                            href={route('payment.instruction', reg.id)} 
                                            className="text-center px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700"
                                        >
                                            Upload Bukti Bayar
                                        </Link>
                                    )}

                                    {reg.payment_status === 'Pembayaran Dikonfirmasi' && (
                                        <>
                                            <a 
                                                href={route('ticket.download', reg.id)} 
                                                className="text-center px-4 py-2 bg-gray-800 text-white rounded-md text-sm font-medium hover:bg-gray-900"
                                            >
                                                Download E-Ticket
                                            </a>
                                            {reg.whatsapp_group_access && (
                                                <a 
                                                    href={eventDetails.whatsapp_group_link} 
                                                    target="_blank" rel="noreferrer"
                                                    className="text-center px-4 py-2 bg-green-500 text-white rounded-md text-sm font-medium hover:bg-green-600"
                                                >
                                                    Gabung Grup WhatsApp
                                                </a>
                                            )}
                                        </>
                                    )}
                                </div>

                            </div>
                        ))
                    )}

                </div>
            </div>
        </AuthenticatedLayout>
    );
}