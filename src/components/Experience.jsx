function Experience({ theme }) {
    const isDark = theme === 'dark';
    return (
        <section id="experience" className="mb-9 w-full">
            <h2 className={`${isDark ? 'text-white border-white' : 'text-black border-black'} font-semibold text-[1.15rem] uppercase border-b pb-1 mb-4`}>Досвід роботи</h2>
            <ul className="list-none p-0 m-0 space-y-6">
                <li>
                    <h3 className={`text-[1.05rem] font-semibold mb-1 ${isDark ? 'text-white' : 'text-black'}`}>Навчальні проекти — Університет</h3>
                    <p className={`italic text-[0.9rem] mb-2 ${isDark ? 'text-neutral-300' : 'text-neutral-600'}`}>Вересень 2023 - Червень 2027</p>
                    <p className={`text-[0.9rem] leading-[1.5] m-0 ${isDark ? 'text-neutral-200' : 'text-neutral-800'}`}>
                        Під час навчання я працював над кількома лабораторними та практичними проектами:
                    </p>
                    <ul className="list-disc pl-5 mt-2.5 space-y-1">
                        <li className={`text-[0.9rem] ${isDark ? 'text-neutral-200' : 'text-neutral-800'}`}>Розробка структури веб-сторінок з використанням семантичного HTML5.</li>
                        <li className={`text-[0.9rem] ${isDark ? 'text-neutral-200' : 'text-neutral-800'}`}>Написання чистого та зрозумілого коду без використання візуального оформлення на перших етапах.</li>
                        <li className={`text-[0.9rem] ${isDark ? 'text-neutral-200' : 'text-neutral-800'}`}>Оформлення базових сторінок-візиток та резюме.</li>
                    </ul>
                </li>
            </ul>
        </section>
    );
}
export default Experience;