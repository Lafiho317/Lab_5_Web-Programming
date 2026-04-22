function Education({ theme }) {
    const isDark = theme === 'dark';
    return (
        <section id="education" className="mb-9 w-full">
            <h2 className={`${isDark ? 'text-white border-white' : 'text-black border-black'} font-semibold text-[1.15rem] uppercase border-b pb-1 mb-4`}>Освіта</h2>
            <ol className="list-none p-0 m-0 space-y-6">
                <li>
                    <h3 className={`text-[1.05rem] font-semibold mb-1 ${isDark ? 'text-white' : 'text-black'}`}>Національний університет "Львівська Політехніка"</h3>
                    <p className={`italic text-[0.9rem] mb-2 ${isDark ? 'text-neutral-300' : 'text-neutral-600'}`}>Вересень 2023 - Червень 2027</p>
                    <p className={`text-[0.9rem] leading-relaxed m-0 ${isDark ? 'text-neutral-200' : 'text-neutral-800'}`}>Спеціальність: Кібербпезпека</p>
                </li>
                <li>
                    <h3 className={`text-[1.05rem] font-semibold mb-1 ${isDark ? 'text-white' : 'text-black'}`}>Курс з Web-програмування</h3>
                    <p className={`text-[0.9rem] leading-relaxed m-0 ${isDark ? 'text-neutral-200' : 'text-neutral-800'}`}>Вивчення основ створення та структурування веб-сторінок.</p>
                </li>
            </ol>
        </section>
    );
}
export default Education;