import React from 'react';
import { Head } from '@inertiajs/react';
import Navbar from '@/Components/Landing/Navbar';
import Hero from '@/Components/Landing/Hero';
import About from '@/Components/Landing/About';
import TicketPricing from '@/Components/Landing/TicketPricing';
import Footer from '@/Components/Landing/Footer';

export default function LandingPage({ auth }) {
    
    // Fungsi untuk Smooth Scroll tetap berada di parent
    // agar bisa di-passing ke komponen Hero
    const scrollToTickets = () => {
        const ticketSection = document.getElementById('ticket-section');
        if (ticketSection) {
            ticketSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900 font-sans scroll-smooth">
            <Head title="Seminar & Training Information" />

            <Navbar auth={auth} />

            <main className="pt-20">
                <Hero onRegisterClick={scrollToTickets} />
                <About />
                <TicketPricing />
            </main>

            <Footer />
        </div>
    );
}