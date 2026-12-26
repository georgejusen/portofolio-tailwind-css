/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["index.html", "dist/js/**/*.js"],
    darkMode: "class",
    theme: {
        container: {
            center: true,
            padding: "16px",
        },
        extend: {
            fontFamily: {
                sans: ["Poppins", "sans-serif"],
            },
            colors: {
                primary: "#3b82f6",
                dark: "#0f172a",
                secondary: "#64748b",
            },
            screens: {
                "2xl": "1320px",
            },
            keyframes: {
                float: {
                    "0%, 100%": { transform: "translateY(0px)" },
                    "50%": { transform: "translateY(-10px)" },
                },
            },
            animation: {
                float: "float 5s ease-in-out infinite",
            },
        },
    },
    plugins: [],
};
