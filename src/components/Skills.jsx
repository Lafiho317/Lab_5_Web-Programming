import React from 'react';

const Skills = ({ theme }) => {
    const isDark = theme === 'dark';
    return (
        <section id="skills" className="mb-10 w-full">
            <h2 className={`${isDark ? 'text-white border-white' : 'text-black border-black'} font-semibold text-[1.15rem] uppercase border-b pb-1 mb-4`}>Навички та технології</h2>
            
            {/* Приховуємо відформатований текст і залишаємо лише кастомні смуги */}
            <p className="hidden">Мої технічні та софт-скіли:</p>
            
            <ul className="list-none p-0 m-0 flex flex-col gap-4">
                <li className="relative pb-[22px]">
                    <strong className={`block text-[0.95rem] font-semibold leading-tight ${isDark ? 'text-white' : 'text-neutral-800'}`}>Мови розмітки: HTML5</strong>
                    <span className={`block text-[0.8rem] mt-0.5 truncate ${isDark ? 'text-neutral-300' : 'text-neutral-600'}`}>семантичні теги</span>
                    <div className="absolute bottom-0 left-0 w-[70%] h-4 bg-[#d9d9d9]"></div>
                    <div className="absolute bottom-0 left-0 w-[45%] h-4 bg-[#6d8eb9] flex items-center justify-end pr-1 text-[0.65rem] text-white font-bold z-10">75%</div>
                </li>

                <li className="relative pb-[22px]">
                    <strong className={`block text-[0.95rem] font-semibold leading-tight ${isDark ? 'text-white' : 'text-neutral-800'}`}>Інструменти: VS Code, Git</strong>
                    <span className={`block text-[0.8rem] mt-0.5 truncate ${isDark ? 'text-neutral-300' : 'text-neutral-600'}`}>базове розуміння контролю версій</span>
                    <div className="absolute bottom-0 left-0 w-[70%] h-4 bg-[#d9d9d9]"></div>
                    <div className="absolute bottom-0 left-0 w-[50%] h-4 bg-[#6d8eb9] flex items-center justify-end pr-1 text-[0.65rem] text-white font-bold z-10">85%</div>
                </li>

                <li className="relative pb-[22px]">
                    <strong className={`block text-[0.95rem] font-semibold leading-tight ${isDark ? 'text-white' : 'text-neutral-800'}`}>Особисті якості: Уважність</strong>
                    <span className={`block text-[0.8rem] mt-0.5 truncate ${isDark ? 'text-neutral-300' : 'text-neutral-600'}`}>бажання вчитися, вирішення проблем</span>
                    <div className="absolute bottom-0 left-0 w-[70%] h-4 bg-[#d9d9d9]"></div>
                    <div className="absolute bottom-0 left-0 w-[60%] h-4 bg-[#6d8eb9] flex items-center justify-end pr-1 text-[0.65rem] text-white font-bold z-10">100%</div>
                </li>
            </ul>
        </section>
    );
};

export default Skills;
