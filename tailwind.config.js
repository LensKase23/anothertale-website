/** @type {import('tailwindcss').Config} */
module.exports = {
    mode: "jit",
    darkMode: "class",
    corePlugins: {
        preflight: false
    },
    important: "#__next",
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx}",
        "./src/components/**/*.{js,ts,jsx,tsx}"
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: "var(--font-poppins)"
            },
            borderWidth: {
                1: "1px"
            }
        }
    },
    plugins: []
};
