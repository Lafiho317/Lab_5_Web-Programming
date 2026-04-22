import React, { useState, useEffect } from 'react';

function Footer({ theme }) {
    const [systemData, setSystemData] = useState({ userAgent: '', platform: '' });
    const isDark = theme === 'dark';

    useEffect(() => {
        const userAgent = navigator.userAgent;
        const platform = navigator.platform;

        localStorage.setItem('userAgent', userAgent);
        localStorage.setItem('platform', platform);

        setSystemData({
            userAgent: localStorage.getItem('userAgent') || '',
            platform: localStorage.getItem('platform') || ''
        });
    }, []);

    return (
        <footer className="mt-auto relative z-10 w-full">
            <h2 className={`${isDark ? 'text-blue-300 border-gray-500' : 'text-[#436ea3] border-gray-400'} font-semibold text-[1.15rem] uppercase border-b pb-1 mb-5`}>
                КОНТАКТНА ІНФОРМАЦІЯ
            </h2>
            <ul className="space-y-5 m-0 p-0 list-none">
                <li className={`text-[0.85rem] font-semibold uppercase ${isDark ? 'text-white' : 'text-neutral-800'}`}>
                    <span className="block mb-[2px]">Телефон:</span>
                    <a href="tel:+380683485782" className={`block normal-case font-normal hover:underline break-all ${isDark ? 'text-orange-300' : 'text-[#cc6633]'}`}>
                        +38 (068) 348-57-82
                    </a>
                </li>
                <li className={`text-[0.85rem] font-semibold uppercase ${isDark ? 'text-white' : 'text-neutral-800'}`}>
                    <span className="block mb-[2px]">Електронна пошта:</span>
                    <a href="mailto:oleksandr.kordiuk.kb.2023@lpnu.ua" className={`block normal-case font-normal hover:underline break-all ${isDark ? 'text-orange-300' : 'text-[#cc6633]'}`}>
                        oleksandr.kordiuk.kb.2023@lpnu.ua
                    </a>
                </li>
                <li className={`text-[0.85rem] font-semibold uppercase ${isDark ? 'text-white' : 'text-neutral-800'}`}>
                    <span className="block mb-[2px]">GitHub:</span>
                    <a href="https://github.com/Lafiho317" className={`block normal-case font-normal hover:underline break-all ${isDark ? 'text-orange-300' : 'text-[#cc6633]'}`}>
                        https://github.com/Lafiho317
                    </a>
                </li>
            </ul>
            
            {systemData.userAgent && (
                <div className={`mt-8 text-[0.85rem] break-all ${isDark ? 'text-neutral-400' : 'text-neutral-500'}`}>
                    <p className={`font-semibold mb-1 uppercase ${isDark ? 'text-neutral-200' : 'text-neutral-800'}`}>Системна інформація:</p>
                    <p className="mb-1"><span className="font-semibold">User Agent:</span> {systemData.userAgent}</p>
                    <p><span className="font-semibold">Platform:</span> {systemData.platform}</p>
                </div>
            )}

            <p className={`text-[0.75rem] mt-12 text-center ${isDark ? 'text-neutral-400' : 'text-neutral-500'}`}>
                &copy; 2026 Олександр. Усі права захищені.
            </p>
        </footer>
    );
}

export default Footer;