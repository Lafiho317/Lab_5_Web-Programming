import React, { useState, useEffect } from 'react';

function ContactForm({ theme }) {
    const [isOpen, setIsOpen] = useState(false);
    const isDark = theme === 'dark';

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsOpen(true);
        }, 60000); // 60 seconds

        return () => clearTimeout(timer);
    }, []);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 p-4">
            <div className={`rounded-lg shadow-2xl w-full max-w-md p-6 sm:p-8 relative ${isDark ? 'bg-[#2b3030] border border-neutral-600' : 'bg-white'}`}>
                <button 
                    onClick={() => setIsOpen(false)}
                    className={`absolute top-4 right-4 transition-colors ${isDark ? 'text-neutral-400 hover:text-white' : 'text-gray-500 hover:text-gray-800'}`}
                    aria-label="Закрити"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                </button>
                
                <h2 className={`font-bold text-2xl mb-6 text-center uppercase ${isDark ? 'text-white' : 'text-[#436ea3]'}`}>Зв'яжіться зі мною</h2>
                
                <form action="https://formspree.io/f/mojpbnno" method="POST" className="space-y-4">
                    <div>
                        <label htmlFor="name" className={`block text-sm font-semibold mb-1 ${isDark ? 'text-neutral-200' : 'text-neutral-700'}`}>Ім'я</label>
                        <input type="text" id="name" name="name" required className={`w-full border rounded-md px-3 py-2 outline-none transition-shadow ${isDark ? 'bg-[#1f2424] border-neutral-600 text-white focus:border-blue-400' : 'border-gray-300 focus:border-[#436ea3] focus:ring-1 focus:ring-[#436ea3]'}`} placeholder="Ваше ім'я" />
                    </div>
                    <div>
                        <label htmlFor="email" className={`block text-sm font-semibold mb-1 ${isDark ? 'text-neutral-200' : 'text-neutral-700'}`}>Email</label>
                        <input type="email" id="email" name="email" required className={`w-full border rounded-md px-3 py-2 outline-none transition-shadow ${isDark ? 'bg-[#1f2424] border-neutral-600 text-white focus:border-blue-400' : 'border-gray-300 focus:border-[#436ea3] focus:ring-1 focus:ring-[#436ea3]'}`} placeholder="Ваш email" />
                    </div>
                    <div>
                        <label htmlFor="phone" className={`block text-sm font-semibold mb-1 ${isDark ? 'text-neutral-200' : 'text-neutral-700'}`}>Телефон</label>
                        <input type="tel" id="phone" name="phone" className={`w-full border rounded-md px-3 py-2 outline-none transition-shadow ${isDark ? 'bg-[#1f2424] border-neutral-600 text-white focus:border-blue-400' : 'border-gray-300 focus:border-[#436ea3] focus:ring-1 focus:ring-[#436ea3]'}`} placeholder="+38 (0XX) XXX-XX-XX" />
                    </div>
                    <div>
                        <label htmlFor="message" className={`block text-sm font-semibold mb-1 ${isDark ? 'text-neutral-200' : 'text-neutral-700'}`}>Повідомлення</label>
                        <textarea id="message" name="message" rows="4" required className={`w-full border rounded-md px-3 py-2 outline-none transition-shadow resize-none ${isDark ? 'bg-[#1f2424] border-neutral-600 text-white focus:border-blue-400' : 'border-gray-300 focus:border-[#436ea3] focus:ring-1 focus:ring-[#436ea3]'}`} placeholder="Напишіть своє повідомлення тут..."></textarea>
                    </div>
                    <button type="submit" className={`w-full text-white font-semibold py-3 rounded-md transition-colors mt-2 text-[1.05rem] ${isDark ? 'bg-blue-600 hover:bg-blue-700' : 'bg-[#436ea3] hover:bg-[#345781]'}`}>
                        Відправити
                    </button>
                </form>
            </div>
        </div>
    );
}

export default ContactForm;
