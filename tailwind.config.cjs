/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./index.html",
        "./components/**/*.{js,ts,jsx,tsx}",
        "./src/**/*.{js,ts,jsx,tsx}",
        "./*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                display: ['Plus Jakarta Sans', 'sans-serif'],
            },
            colors: {
                // Override default black to use brand black
                black: '#010202',
                // Explicit brand colors for clarity
                brand: {
                    black: '#010202',
                    white: '#FFFFFF',
                },
            },
        },
    },
    plugins: [],
}
