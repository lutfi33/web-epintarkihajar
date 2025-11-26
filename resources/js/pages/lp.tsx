import { dashboard, login, register } from '@/routes';
import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Welcome({
    canRegister = true,
}: {
    canRegister?: boolean;
}) {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="E Pintar Ki Hajar">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600"
                    rel="stylesheet"
                />
            </Head>

            <div className="flex min-h-screen flex-col items-center bg-[#ffe19d] p-6 text-[#1b1b18] lg:justify-center lg:p-8 dark:bg-[#0a0a0a]">
                <header className="mb-6 w-full max-w-[335px] text-sm not-has-[nav]:hidden lg:max-w-4xl">
                    <nav className="flex items-center justify-end gap-4">
                        {auth.user ? (
                            <Link
                                href={dashboard()}
                                className="inline-block rounded-sm border border-[#19140035] px-5 py-1.5 text-sm leading-normal text-[#1b1b18] hover:border-[#1915014a] dark:border-[#3E3E3A] dark:text-[#EDEDEC] dark:hover:border-[#62605b]"
                            >
                                Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href={login()}
                                    className="inline-block rounded-sm border border-transparent px-5 py-1.5 text-sm leading-normal text-[#1b1b18] hover:border-[#19140035] dark:text-[#EDEDEC] dark:hover:border-[#3E3E3A]"
                                >
                                    Log in
                                </Link>
                                {canRegister && (
                                    <Link
                                        href={register()}
                                        className="inline-block rounded-sm border border-[#19140035] px-5 py-1.5 text-sm leading-normal text-[#1b1b18] hover:border-[#1915014a] dark:border-[#3E3E3A] dark:text-[#EDEDEC] dark:hover:border-[#62605b]"
                                    >
                                        Register
                                    </Link>
                                )}
                            </>
                        )}
                    </nav>
                </header>

                <main className="w-full px-6 py-12 text-center lg:py-20">
                    <h1 className="text-4xl font-bold leading-tight mb-4 text-[#1b1b18] dark:text-[#EDEDEC] lg:text-5xl">
                        Yuk Mulai Belajar Bersama E Pintar Ki Hajar
                    </h1>

                    <p className="max-w-2xl mx-auto text-base text-[#3e3e3a] dark:text-[#dedede] mb-6 lg:text-lg">
                        Platform pembelajaran interaktif untuk membantu siswa belajar dengan
                        lebih mudah, menarik, dan menyenangkan. Akses materi kapan saja dan
                        pelajari dengan ritme yang nyaman untukmu.
                    </p>

                    <Link
                        href={dashboard()}
                        className="inline-block animate-bounce cursor-pointer bg-amber-600 px-6 py-3 text-lg font-medium text-white rounded-xl shadow-md hover:bg-amber-700 active:scale-95 transition-all"
                    >
                        Mulai Sekarang
                    </Link>
                </main>

                <div className="hidden h-14.5 lg:block"></div>
            </div>
        </>
    );
}
