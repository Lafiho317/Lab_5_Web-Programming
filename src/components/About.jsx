import React from 'react';

const About = ({ theme }) => {
    const isDark = theme === 'dark';
    return (
        <section id="about" className="mb-10 relative z-10 w-full">
            {/* Profile Photo */}
            <div className={`w-[200px] h-[200px] mx-auto mb-10 rounded-full overflow-hidden border-[5px] ${isDark ? 'border-[#4b5563] bg-neutral-800' : 'border-[#aebfd1] bg-white'} shadow-md`}>
                <img 
                    src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png" 
                    alt="Фото профілю" 
                    className="w-full h-full object-cover opacity-80"
                />
            </div>

            <h2 className={`${isDark ? 'text-blue-300 border-gray-500' : 'text-[#436ea3] border-gray-400'} font-semibold text-[1.15rem] uppercase border-b pb-1 mb-4`}>ПРОФІЛЬ</h2>
            <p className={`text-[0.95rem] leading-relaxed text-justify m-0 ${isDark ? 'text-neutral-200' : 'text-neutral-800'}`}>
                Привіт! Я — студент, який вивчає веб-програмування та прагне стати професійним розробником. Мене завжди захоплював процес створення сайтів і веб-додатків. Я маю базові знання у створенні структури сторінок і готовий вдосконалювати свої навички у фронтенді та бекенді. Моя мета — створювати зручні та доступні веб-інтерфейси.
            </p>
        </section>
    );
};

export default About;
